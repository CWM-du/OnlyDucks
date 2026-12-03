'use client';

import { SiteHeader } from '../../components/site-header';
import { SiteFooter } from '../../components/site-footer';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLocale } from '../../components/locale-provider';

type Profile = { displayName: string; role: string; level: string; interests: string; goal: string; bio: string; avatarDataUrl: string };
const emptyProfile: Profile = { displayName: '', role: '', level: 'Exploring', interests: '', goal: '', bio: '', avatarDataUrl: '' };
const storageKey = 'onlyducks:developer-profile:v1';
const experienceLevels = ['Exploring', 'Beginner', 'Intermediate', 'Advanced', 'Experienced professional'];
const demoProfile: Profile = {
  displayName: 'Alex Rivera',
  role: 'Frontend Developer',
  level: 'Intermediate',
  interests: 'React, TypeScript, UX, accessibility',
  goal: 'Build and ship a full-stack portfolio project',
  bio: 'Curious developer based in Barcelona. I enjoy turning complex ideas into useful, accessible products.',
  avatarDataUrl: '/Ducks/profile-user-photo-sample/duckydev_profile.png',
};

function readProfile(value: string | null): Profile {
  if (!value) return emptyProfile;
  try {
    const parsed: unknown = JSON.parse(value);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return emptyProfile;
    const candidate = parsed as Record<string, unknown>;
    const readText = (field: keyof Omit<Profile, 'level'>, maxLength: number) =>
      typeof candidate[field] === 'string' ? (candidate[field] as string).slice(0, maxLength) : '';
    const level = typeof candidate.level === 'string' && experienceLevels.includes(candidate.level)
      ? candidate.level
      : emptyProfile.level;
    return {
      displayName: readText('displayName', 60),
      role: readText('role', 80),
      level,
      interests: readText('interests', 180),
      goal: readText('goal', 120),
      bio: readText('bio', 360),
      avatarDataUrl: typeof candidate.avatarDataUrl === 'string' && (candidate.avatarDataUrl.startsWith('data:image/') || candidate.avatarDataUrl === '/Ducks/profile-user-photo-sample/duckydev_profile.png') && candidate.avatarDataUrl.length <= 1_500_000 ? candidate.avatarDataUrl : '',
    };
  } catch {
    return emptyProfile;
  }
}

export default function ProfilePage() {
  const { t } = useLocale();
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [saveStatus, setSaveStatus] = useState<'unsaved' | 'saved' | 'save-error' | 'cleared' | 'clear-error' | 'storage-unavailable'>('unsaved');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) setProfile(readProfile(stored));
    } catch {
      setSaveStatus('storage-unavailable');
    }
    setReady(true);
  }, []);

  function loadDemoProfile() {
    setProfile(demoProfile);
    setSaveStatus('unsaved');
  }

  function update(field: keyof Profile, value: string) {
    setProfile((current) => ({ ...current, [field]: value }));
    setSaveStatus((current) => current === 'storage-unavailable' ? current : 'unsaved');
  }

  function updateAvatar(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 1_000_000) {
      setSaveStatus('save-error');
      event.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProfile((current) => ({ ...current, avatarDataUrl: reader.result as string }));
        setSaveStatus('unsaved');
      }
    };
    reader.onerror = () => setSaveStatus('save-error');
    reader.readAsDataURL(file);
  }

  function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(profile));
      setSaveStatus('saved');
    } catch {
      setSaveStatus('save-error');
    }
  }

  function clearProfile() {
    setProfile(emptyProfile);
    try {
      window.localStorage.removeItem(storageKey);
      setSaveStatus('cleared');
    } catch {
      setSaveStatus('clear-error');
    }
  }

  return (
    <>
      <a className="skip-link" href="#page-content">{t('skip')}</a>
      <main className="app-shell">
      <SiteHeader active="/profile" status={t("preview")} />

      <section id="page-content" tabIndex={-1} className="page-intro" aria-labelledby="page-title">
        <p className="eyebrow"><span className="eyebrow-line" /> {t('profileEyebrow')}</p>
        <h1 id="page-title">{t('profileTitle')}</h1>
        <p className="hero-copy">{t('profileLead')}</p>
      </section>

      <div className="local-data-note" role="note"><strong>{t('privatePreview')}</strong> {t('privatePreviewBody')}</div>
      <div className="profile-layout">
        <form className="profile-form" onSubmit={saveProfile}>
          <div className="section-heading"><div><p className="eyebrow">{t('yourDetails')}</p><h2>{t('developerProfile')}</h2></div><span className="section-note">{t('optionalFields')}</span></div>
          <label className="field-label" htmlFor="avatarUpload">{t('avatar')}</label>
          <div className="profile-avatar-editor">
            <span className="profile-avatar" aria-hidden="true">{profile.avatarDataUrl ? <img src={profile.avatarDataUrl} alt="" /> : profile.displayName.trim() ? profile.displayName.trim().slice(0, 2).toUpperCase() : 'OD'}</span>
            <div><input id="avatarUpload" className="form-control" type="file" accept="image/png,image/jpeg,image/webp" onChange={updateAvatar} /><small>{t('avatarHelp')}</small></div>
          </div>
          <label className="field-label" htmlFor="displayName">{t('displayName')}</label>
          <input id="displayName" className="form-control" autoComplete="name" required value={profile.displayName} onChange={(e) => update('displayName', e.target.value)} maxLength={60} placeholder={t('displayNamePlaceholder')} />
          <label className="field-label" htmlFor="role">{t('role')}</label>
          <input id="role" className="form-control" value={profile.role} onChange={(e) => update('role', e.target.value)} maxLength={80} placeholder={t('rolePlaceholder')} />
          <label className="field-label" htmlFor="level">{t('experience')}</label>
          <select id="level" className="form-control" value={profile.level} onChange={(e) => update('level', e.target.value)}><option value="Exploring">{t("exploring")}</option><option value="Beginner">{t("beginner")}</option><option value="Intermediate">{t("intermediate")}</option><option value="Advanced">{t("advanced")}</option><option value="Experienced professional">{t("experienced")}</option></select>
          <label className="field-label" htmlFor="interests">{t('interests')}</label>
          <input id="interests" className="form-control" value={profile.interests} onChange={(e) => update('interests', e.target.value)} maxLength={180} placeholder={t('interestsPlaceholder')} />
          <label className="field-label" htmlFor="goal">{t('goal')}</label>
          <input id="goal" className="form-control" value={profile.goal} onChange={(e) => update('goal', e.target.value)} maxLength={120} placeholder={t('goalPlaceholder')} />
          <label className="field-label" htmlFor="bio">{t('aboutYou')}</label>
          <textarea id="bio" className="form-control form-textarea" value={profile.bio} onChange={(e) => update('bio', e.target.value)} maxLength={360} rows={4} placeholder={t('aboutPlaceholder')} />
          <div className="form-actions"><button className="button button-primary" type="submit" disabled={!ready}>{t('saveDevice')}</button><button className="button button-secondary" type="button" onClick={loadDemoProfile}>{t('loadDemo')}</button><button className="button button-secondary" type="button" onClick={clearProfile}>{t('clearProfile')}</button></div>
          <p className="form-feedback" id="profile-form-status" role="status" aria-live="polite" aria-atomic="true">{saveStatus === 'storage-unavailable' ? t('storageUnavailable') : saveStatus === 'save-error' ? t('saveError') : saveStatus === 'clear-error' ? t('clearError') : saveStatus === 'cleared' ? t('cleared') : saveStatus === 'saved' ? t('saved') : t('unsaved')}</p>
        </form>

        <aside className="profile-preview" aria-label="Live profile preview">
          <p className="eyebrow">{t('livePreview')}</p><div className="profile-avatar" aria-hidden="true">{profile.avatarDataUrl ? <img src={profile.avatarDataUrl} alt="" /> : profile.displayName.trim() ? profile.displayName.trim().slice(0, 2).toUpperCase() : 'OD'}</div>
          <h2>{profile.displayName.trim() || t('yourName')}</h2><p className="profile-role">{profile.role || t('yourRole')}</p>
          <span className="profile-level">{profile.level}</span>
          <div className="preview-divider" /><h3>{t('interestedIn')}</h3><p>{profile.interests || t('interestsEmpty')}</p>
          <h3>{t('nextGoal')}</h3><p>{profile.goal || t('goalEmpty')}</p>
          {profile.bio && <><h3>{t('about')}</h3><p>{profile.bio}</p></>}
          <span className="preview-footnote">{t('previewPrivate')}</span>
        </aside>
      </div>
      <SiteFooter />
    </main>
    </>
  );
}
