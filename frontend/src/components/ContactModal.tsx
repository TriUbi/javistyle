import { useCopy } from "../i18n/index";
import Icon from "./Icon";
import React, { useEffect, useRef, useState } from 'react';
import { email, services } from '../data/services';

export default function ContactModal() {
  const t = useCopy();
  const options = [
    { id: 'initial', label: t.initial, message: t.initialMessage },
    ...services.map(({ id }) => ({ id, label: t[id], message: t[`${id}Message` as const] })),
    { id: 'help', label: t.help, message: t.helpMessage },
  ];
  const initialService = t.initial;
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState(t.initialMessage);
  const [prepared, setPrepared] = useState(false);
  const [mailLink, setMailLink] = useState('');

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element) || !dialog.current) return;
      const link = event.target.closest('a');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const isContact = href === '#contacto' || href === '/#contacto';
      const isRequest = href.startsWith(`mailto:${email}`) && link.classList.contains('button');
      if (!isContact && !isRequest) return;
      event.preventDefault();
      const subject = href.includes('?') ? new URLSearchParams(href.split('?')[1]).get('subject') : '';
      const chosen = services.find((item) => item.subject === subject);
      const selectedService = chosen ? t[chosen.id] : initialService;
      setService(selectedService);
      setMessage(options.find(option => option.id === chosen?.id)?.message ?? t.initialMessage);
      setPrepared(false);
      setMailLink('');
      dialog.current.querySelector('form')?.reset();
      opener.current = link;
      if (!dialog.current.open) dialog.current.showModal();
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [t]);

  const close = () => dialog.current?.close();
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get('name')).trim();
    const address = String(fields.get('email')).trim();
    const message = String(fields.get('message')).trim();
    const subject = `${t.request}: ${service} · ${name}`;
    const body = `${message}\n\n${t.serviceLabel}: ${service}\n${t.name}: ${name}\n${t.email}: ${address}\n${t.mode}: ${fields.get('mode')}\n\n${t.thanks},\n${name}`;
    const link = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMailLink(link);
    setPrepared(true);
    window.location.href = link;
  };

  return (
    <dialog className="contact-modal" ref={dialog} aria-labelledby="contact-modal-title" aria-describedby="contact-modal-description"
      onClose={() => { const trigger = opener.current?.getClientRects().length ? opener.current : document.querySelector<HTMLButtonElement>('.menu-toggle'); trigger?.focus(); }} onClick={(event) => { if (event.target === dialog.current) { const bounds = dialog.current.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close(); } }}>
      <button className="contact-modal-close" type="button" onClick={close} aria-label={t.closeForm}><Icon name="close" /></button>
      <p className="eyebrow">{t.begin}</p>
      <h2 id="contact-modal-title">{t.formTitle}<em>{t.formEnd}</em></h2>
      <p id="contact-modal-description">{t.formInfo}</p>
      <form onSubmit={submit}>
        <div className="contact-form-row">
          <label htmlFor="request-name">{t.name}<input id="request-name" name="name" autoComplete="name" required maxLength={100} /></label>
          <label htmlFor="request-email">{t.email}<input id="request-email" name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        </div>
        <label htmlFor="request-service">{t.interest}<select id="request-service" name="service" value={service} onChange={(event) => { const option = options[event.target.selectedIndex]; setService(option.label); setMessage(option.message); setPrepared(false); }}>
          {options.map(option => <option key={option.id}>{option.label}</option>)}
        </select></label>
        <label htmlFor="request-mode">{t.format}<select id="request-mode" name="mode"><option>Online</option><option>{t.inPerson}</option><option>{t.later}</option></select></label>
        <label htmlFor="request-message">{t.message}<textarea id="request-message" name="message" value={message} onChange={(event) => { setMessage(event.target.value); setPrepared(false); }} rows={5} required maxLength={1500} placeholder={t.placeholder} /></label>
        <p className="contact-form-note">{t.note}</p>
        <button className={`button${service === initialService ? ' button-free-consultation' : ''}`} type="submit">{t.send} <Icon name="arrow-up-right" /></button>
        {prepared && <div className="contact-form-status" role="status"><p>{t.ready}<a href={mailLink}>{t.retry}</a>.</p><p>{t.direct} <a href={`mailto:${email}`}>{email}</a>.</p></div>}
      </form>
    </dialog>
  );
}
