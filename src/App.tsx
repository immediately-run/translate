import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { chat, useFormFactor } from '@immediately-run/sdk';
import {
  ArrowRightLeft,
  Copy,
  Languages,
  LoaderCircle,
  Sparkles,
  Square,
} from './components/icons';
import './index.css';
import './App.css';
import Nav from './components/Nav';
import { DETECT_LANGUAGE_CODE, languageOptions } from './data/languages';
import type { LanguageOption } from './data/languages';
import { buildTranslationPrompt, getFriendlyChatError, getLanguageLabel } from './lib/translation';

type Status = 'idle' | 'streaming' | 'done' | 'error';

function App() {
  const formFactor = useFormFactor();
  const [fromLanguage, setFromLanguage] = useState<string>(DETECT_LANGUAGE_CODE);
  const [toLanguage, setToLanguage] = useState<string>('es');
  const [inputText, setInputText] = useState('Hello. How are you today?');
  const [outputText, setOutputText] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const maybeInsets = formFactor as typeof formFactor & {
      insets?: { top: number; right: number };
    };

    root.style.setProperty('--chrome-inset-top', `${maybeInsets.insets?.top ?? 0}px`);
    root.style.setProperty('--chrome-inset-right', `${maybeInsets.insets?.right ?? 0}px`);
  }, [formFactor]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const canTranslate = inputText.trim().length > 0 && status !== 'streaming';
  const outputPlaceholder = useMemo(() => {
    if (status === 'streaming') {
      return 'Translating…';
    }

    if (status === 'error') {
      return errorMessage;
    }

    return 'Your translation will appear here.';
  }, [errorMessage, status]);

  const handleSwap = useCallback(() => {
    if (fromLanguage === DETECT_LANGUAGE_CODE) {
      return;
    }

    setFromLanguage(toLanguage);
    setToLanguage(fromLanguage);
    setInputText(outputText || inputText);
    setOutputText(inputText);
    setErrorMessage('');
    setStatus(outputText ? 'done' : 'idle');
  }, [fromLanguage, inputText, outputText, toLanguage]);

  const handleStop = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const handleCopy = useCallback(async () => {
    if (!outputText) {
      return;
    }

    await navigator.clipboard.writeText(outputText);
    setCopied(true);

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 1600);
  }, [outputText]);

  const handleTranslate = useCallback(async () => {
    const trimmedInput = inputText.trim();
    if (!trimmedInput) {
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setCopied(false);
    setErrorMessage('');
    setOutputText('');
    setStatus('streaming');

    try {
      const stream = chat({
        modelHint: 'smart',
        signal: controller.signal,
        messages: [
          {
            role: 'system',
            content: [
              {
                type: 'text',
                text: 'You are a precise translation engine.',
              },
            ],
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: buildTranslationPrompt(trimmedInput, fromLanguage, toLanguage),
              },
            ],
          },
        ],
      });

      for await (const delta of stream) {
        if (delta.type === 'text-delta') {
          setOutputText((current) => current + delta.text);
        }
      }

      setStatus('done');
    } catch (error) {
      setErrorMessage(getFriendlyChatError(error));
      setStatus('error');
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  }, [fromLanguage, inputText, toLanguage]);

  const handleInputKeyDown = useCallback(
    (event: KeyboardEvent<HTMLTextAreaElement>) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'Enter' && canTranslate) {
        event.preventDefault();
        void handleTranslate();
      }
    },
    [canTranslate, handleTranslate],
  );

  return (
    <>
      <Nav />
      <main className="wrap app-shell" id="app">
        <section className="translator-hero">
          <div>
            <p className="eyebrow">
              <Sparkles aria-hidden="true" size={14} strokeWidth={2} />
              Streaming translation with immediately.run.
            </p>
            <h1>
              Translate text fast, with a clean interface and no API keys.
            </h1>
            <p className="hero-copy">
              Pick your languages, write or paste text, then watch the translation stream in as it arrives.
            </p>
          </div>
          <div className="hero-chip">
            <Languages aria-hidden="true" size={18} strokeWidth={2} />
            <span className="grad-text">{getLanguageLabel(toLanguage)}</span>
          </div>
        </section>

        <section className="translator-card">
          <div className="language-row">
            <label className="field language-field">
              <span className="field-label">From</span>
              <select value={fromLanguage} onChange={(event) => setFromLanguage(event.target.value)}>
                {languageOptions.map((language: LanguageOption) => (
                  <option key={language.code} value={language.code}>
                    {language.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              className="swap-button"
              type="button"
              onClick={handleSwap}
              aria-label="Swap languages"
              disabled={fromLanguage === DETECT_LANGUAGE_CODE}
            >
              <ArrowRightLeft aria-hidden="true" size={18} strokeWidth={2} />
            </button>

            <label className="field language-field">
              <span className="field-label">To</span>
              <select value={toLanguage} onChange={(event) => setToLanguage(event.target.value)}>
                {languageOptions
                  .filter((language: LanguageOption) => language.code !== DETECT_LANGUAGE_CODE)
                  .map((language: LanguageOption) => (
                    <option key={language.code} value={language.code}>
                      {language.label}
                    </option>
                  ))}
              </select>
            </label>
          </div>

          <div className="panes">
            <label className="pane input-pane">
              <div className="pane-head">
                <span>Input</span>
                <span className="pane-meta">Cmd/Ctrl + Enter</span>
              </div>
              <textarea
                value={inputText}
                onChange={(event) => setInputText(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type or paste text to translate."
              />
            </label>

            <section className="pane output-pane" aria-live="polite">
              <div className="pane-head">
                <span>Output</span>
                <span className="pane-meta">{status === 'streaming' ? 'Streaming' : 'Ready'}</span>
              </div>
              <div className={`output-surface ${status === 'error' ? 'is-error' : ''}`}>
                {outputText ? <p>{outputText}</p> : <p className="placeholder">{outputPlaceholder}</p>}
              </div>
            </section>
          </div>

          <div className="action-row">
            <button className="btn btn-primary action-button" type="button" onClick={() => void handleTranslate()} disabled={!canTranslate}>
              {status === 'streaming' ? (
                <>
                  <LoaderCircle aria-hidden="true" size={16} strokeWidth={2} className="spin" />
                  Translating…
                </>
              ) : (
                'Translate'
              )}
            </button>

            {status === 'streaming' ? (
              <button className="btn btn-ghost action-button" type="button" onClick={handleStop}>
                <Square aria-hidden="true" size={15} strokeWidth={2} />
                Stop
              </button>
            ) : null}

            {status === 'done' && outputText ? (
              <button className="btn btn-ghost action-button" type="button" onClick={() => void handleCopy()}>
                <Copy aria-hidden="true" size={16} strokeWidth={2} />
                {copied ? 'Copied' : 'Copy'}
              </button>
            ) : null}
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
