/*
Program name : ContactForm.jsx
Description  : Three-field enquiry form with validation, honeypot and Web3Forms delivery.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-05

History
Date          Description                       Programmer name
2026-12-05    Initial Implementation            EPPE
2026-12-05    Keep focused field below header   EPPE
2026-12-05    Add no-JS action and autofill     EPPE
2026-12-05    Sync hydration, status, novalid   EPPE
*/

import { useEffect, useId, useRef, useState } from 'react';
import { homeCopy } from '../data/homeCopy.js';
import { sendContact, validateContact, WEB3FORMS_KEY } from '../lib/contact.js';

const LINK_CLS =
  'text-denim hover:text-denim-dark underline underline-offset-[3px] decoration-1 font-semibold transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-denim-brand focus-visible:outline-offset-2 focus-visible:rounded-lg';

/* Turns the email address inside an error message into a clickable mailto link. */
function renderErrorWithMailto(errorText) {
  const match = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/.exec(
    errorText
  );
  if (!match) {
    return errorText;
  }
  const email = match[1];
  const start = match.index;
  return (
    <>
      {errorText.slice(0, start)}
      <a href={`mailto:${email}`} className={LINK_CLS}>
        {email}
      </a>
      {errorText.slice(start + email.length)}
    </>
  );
}

/* Links the Privacy page phrase inside the form delivery note without duplicating copy. */
function renderNote(noteText) {
  const target = 'Privacy page';
  const index = noteText.indexOf(target);
  if (index === -1) {
    return noteText;
  }
  return (
    <>
      {noteText.slice(0, index)}
      <a href="privacy.html" className={LINK_CLS}>
        {target}
      </a>
      {noteText.slice(index + target.length)}
    </>
  );
}

/* Renders the closing enquiry form with validation and Web3Forms submission state. */
export default function ContactForm({
  copy = homeCopy.form,
  accessKey = WEB3FORMS_KEY,
  fetchImpl,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [hydrated, setHydrated] = useState(false);

  const sendingRef = useRef(false);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  /* Enables custom validation after hydration and preserves pre-hydration input values. */
  useEffect(() => {
    setHydrated(true);
    if (nameRef.current?.value) setName(nameRef.current.value);
    if (emailRef.current?.value) setEmail(emailRef.current.value);
    if (messageRef.current?.value) setMessage(messageRef.current.value);
  }, []);

  /* Syncs sibling inputs populated by browser autofill and clears stale submit status. */
  function syncSiblingFields(changedField) {
    if (changedField !== 'name' && nameRef.current && nameRef.current.value !== name) {
      setName(nameRef.current.value);
    }
    if (changedField !== 'email' && emailRef.current && emailRef.current.value !== email) {
      setEmail(emailRef.current.value);
    }
    if (changedField !== 'message' && messageRef.current && messageRef.current.value !== message) {
      setMessage(messageRef.current.value);
    }
    if (status === 'sent' || status === 'failed') {
      setStatus('idle');
    }
  }

  const baseId = useId();
  const nameId = `${baseId}-name`;
  const nameErrorId = `${baseId}-name-error`;
  const emailId = `${baseId}-email`;
  const emailHintId = `${baseId}-email-hint`;
  const emailErrorId = `${baseId}-email-error`;
  const messageId = `${baseId}-message`;
  const messageHintId = `${baseId}-message-hint`;
  const messageErrorId = `${baseId}-message-error`;

  /* Validates inputs and sends one request when valid, ignoring double clicks. */
  async function handleSubmit(event) {
    event.preventDefault();
    if (sendingRef.current) {
      return;
    }

    const currentName = nameRef.current?.value ?? name;
    const currentEmail = emailRef.current?.value ?? email;
    const currentMessage = messageRef.current?.value ?? message;
    if (currentName !== name) setName(currentName);
    if (currentEmail !== email) setEmail(currentEmail);
    if (currentMessage !== message) setMessage(currentMessage);

    const nextErrors = validateContact({
      name: currentName,
      email: currentEmail,
      message: currentMessage,
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    sendingRef.current = true;
    setStatus('sending');

    const fields = {
      name: currentName,
      email: currentEmail,
      message: currentMessage,
    };
    if (botcheck) {
      fields.botcheck = true;
    }

    try {
      const result = await sendContact(fields, accessKey, fetchImpl ?? fetch);
      if (result && result.ok) {
        setName('');
        setEmail('');
        setMessage('');
        if (nameRef.current) nameRef.current.value = '';
        if (emailRef.current) emailRef.current.value = '';
        if (messageRef.current) messageRef.current.value = '';
        setBotcheck(false);
        setStatus('sent');
      } else {
        setStatus('failed');
      }
    } finally {
      sendingRef.current = false;
    }
  }

  const inputCls =
    'scroll-mt-48 w-full max-w-full min-w-0 min-h-[44px] px-[14px] py-[10px] border rounded-xl bg-card text-ink placeholder:text-slate placeholder:opacity-100 font-sans text-[16px] leading-[1.4] focus-visible:outline-[3px] focus-visible:outline-denim-brand focus-visible:outline-offset-2';

  const isSending = status === 'sending';

  return (
    /* Enquiry form block sitting below the closing booking card. */
    <div className="mt-10 max-w-[62ch]">
      <h3 className="font-display font-semibold text-heading text-[1.25rem] leading-[1.15] mb-2">
        {copy.h3}
      </h3>
      <p className="text-slate mb-5 max-w-[64ch]">{copy.intro}</p>

      <form
        action="https://api.web3forms.com/submit"
        method="post"
        noValidate={hydrated}
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <input type="hidden" name="access_key" value={accessKey} />
        <input type="hidden" name="from_name" value="Portfolio contact form" />
        {/* Name field with inline validation error. */}
        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor={nameId}
            className="text-heading text-[15px] font-semibold"
          >
            {copy.nameLabel}
          </label>
          <input
            ref={nameRef}
            id={nameId}
            type="text"
            name="name"
            required
            autoComplete="name"
            placeholder={copy.namePlaceholder}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              syncSiblingFields('name');
              if (errors.name) {
                setErrors((prev) => ({ ...prev, name: undefined }));
              }
            }}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? nameErrorId : undefined}
            className={`${inputCls} ${errors.name ? 'border-crimson' : 'border-border-ui'}`}
          />
          {errors.name && (
            <p
              id={nameErrorId}
              className="text-crimson text-[14px] font-medium max-w-[64ch]"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Email field with reply hint and inline validation error. */}
        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor={emailId}
            className="text-heading text-[15px] font-semibold"
          >
            {copy.emailLabel}
          </label>
          <p
            id={emailHintId}
            className="text-slate text-[14px] leading-[1.4] max-w-[64ch]"
          >
            {copy.emailHint}
          </p>
          <input
            ref={emailRef}
            id={emailId}
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder={copy.emailPlaceholder}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              syncSiblingFields('email');
              if (errors.email) {
                setErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={
              errors.email ? `${emailHintId} ${emailErrorId}` : emailHintId
            }
            className={`${inputCls} ${errors.email ? 'border-crimson' : 'border-border-ui'}`}
          />
          {errors.email && (
            <p
              id={emailErrorId}
              className="text-crimson text-[14px] font-medium max-w-[64ch]"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Message field with prompt hint and inline validation error. */}
        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor={messageId}
            className="text-heading text-[15px] font-semibold"
          >
            {copy.messageLabel}
          </label>
          <p
            id={messageHintId}
            className="text-slate text-[14px] leading-[1.4] max-w-[64ch]"
          >
            {copy.messageHint}
          </p>
          <textarea
            ref={messageRef}
            id={messageId}
            name="message"
            required
            rows={4}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              syncSiblingFields('message');
              if (errors.message) {
                setErrors((prev) => ({ ...prev, message: undefined }));
              }
            }}
            aria-invalid={errors.message ? 'true' : undefined}
            aria-describedby={
              errors.message
                ? `${messageHintId} ${messageErrorId}`
                : messageHintId
            }
            className={`${inputCls} min-h-[120px] resize-y ${errors.message ? 'border-crimson' : 'border-border-ui'}`}
          />
          {errors.message && (
            <p
              id={messageErrorId}
              className="text-crimson text-[14px] font-medium max-w-[64ch]"
            >
              {errors.message}
            </p>
          )}
        </div>

        {/* Hidden honeypot checkbox included in submission only when ticked. */}
        <input
          type="checkbox"
          name="botcheck"
          checked={botcheck}
          onChange={(event) => setBotcheck(event.target.checked)}
          tabIndex={-1}
          aria-hidden="true"
          className="hidden"
        />

        <button
          type="submit"
          disabled={isSending}
          className="self-start inline-flex items-center justify-center min-h-[44px] px-5 py-[11px] rounded-xl bg-transparent hover:bg-card text-ink border border-border-ui hover:border-heading font-sans text-[16px] font-semibold leading-[1.2] cursor-pointer whitespace-nowrap transition-[background-color,border-color] duration-[130ms] hover:duration-200 focus-visible:outline-[3px] focus-visible:outline-denim-brand focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSending ? copy.sending : copy.button}
        </button>

        {/* Live status feedback for sending, sent and failed delivery states. */}
        <p
          role="status"
          className="min-h-[1.5em] text-ink text-[15px] font-medium max-w-[64ch]"
        >
          {status === 'sending' && copy.sending}
          {status === 'sent' && copy.success}
          {status === 'failed' && renderErrorWithMailto(copy.error)}
        </p>
      </form>

      <p className="mt-3 text-slate text-[14px] max-w-[64ch]">
        {renderNote(copy.note)}
      </p>
    </div>
  );
}
