'use client';

import { SiteHeader } from '../../components/site-header';
import { SiteFooter } from '../../components/site-footer';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type Profile = { displayName: string; role: string; level: string; interests: string; goal: string; bio: string; avatarDataUrl: string };
const emptyProfile: Profile = { displayName: '', role: '', level: 'Exploring', interests: '', goal: '', bio: '', avatarDataUrl: '' };
const storageKey = 'onlyducks:developer-profile:v1';
const experienceLevels = ['Exploring', 'Beginner', 'Intermediate', 'Advanced', 'Experienced professional'];
const demoAvatarSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" rx="128" fill="#dcebe7"/><path d="M37 256c8-54 42-82 91-82s83 28 91 82" fill="#315c59"/><path d="M75 111c0-49 22-76 57-76 38 0 57 29 57 76v28H75z" fill="#263c43"/><ellipse cx="128" cy="119" rx="55" ry="66" fill="#c98763"/><path d="M73 105c2-48 24-70 58-70 29 0 50 18 55 54-19-4-34-18-43-31-16 20-40 34-70 38" fill="#263c43"/><circle cx="108" cy="120" r="4" fill="#263238"/><circle cx="148" cy="120" r="4" fill="#263238"/><path d="M116 146q12 9 24 0" fill="none" stroke="#8e4f43" stroke-width="4" stroke-linecap="round"/><path d="M93 185q35 24 70 0" fill="none" stroke="#f0c7a8" stroke-width="8" stroke-linecap="round"/></svg>`;
const demoProfile: Profile = {
  displayName: 'Alex Rivera',
  role: 'Frontend Developer',
  level: 'Intermediate',
  interests: 'React, TypeScript, UX, accessibility',
  goal: 'Build and ship a full-stack portfolio project',
  bio: 'Curious developer based in Barcelona. I enjoy turning complex ideas into useful, accessible products.',
  avatarDataUrl: `data:image/svg+xml,${encodeURIComponent(demoAvatarSvg)}`,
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
      avatarDataUrl: typeof candidate.avatarDataUrl === 'string' && candidate.avatarDataUrl.startsWith('data:image/') && candidate.avatarDataUrl.length <= 1_500_000 ? candidate.avatarDataUrl : '',
    };
  } catch {
    return emptyProfile;
  }
}

export default function ProfilePage() {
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
      <a className="skip-link" href="#page-content">Skip to main content</a>
      <main className="app-shell">
      <SiteHeader active="/profile" status="Preview" />

      <section id="page-content" tabIndex={-1} className="page-intro" aria-labelledby="page-title">
        <p className="eyebrow"><span className="eyebrow-line" /> YOUR DEVELOPER SPACE</p>
        <h1 id="page-title">Make it <span className="heading-accent">yours.</span></h1>
        <p className="hero-copy">Create a lightweight snapshot of what you do, what you are learning, and where you want to go next.</p>
      </section>

      <div className="local-data-note" role="note"><strong>Private preview:</strong> this profile is saved only in this browser. It is not connected to your account or shared with mentors.</div>
      <div className="profile-layout">
        <form className="profile-form" onSubmit={saveProfile}>
          <div className="section-heading"><div><p className="eyebrow">YOUR DETAILS</p><h2>Developer profile</h2></div><span className="section-note">Optional fields</span></div>
          <label className="field-label" htmlFor="avatarUpload">Profile avatar</label>
          <div className="profile-avatar-editor">
            <span className="profile-avatar" aria-hidden="true">{profile.avatarDataUrl ? <img src={profile.avatarDataUrl} alt="" /> : profile.displayName.trim() ? profile.displayName.trim().slice(0, 2).toUpperCase() : 'OD'}</span>
            <div><input id="avatarUpload" className="form-control" type="file" accept="image/png,image/jpeg,image/webp" onChange={updateAvatar} /><small>PNG, JPG or WebP · max 1 MB. Stored on this device in this preview.</small></div>
          </div>
          <label className="field-label" htmlFor="displayName">Display name</label>
          <input id="displayName" className="form-control" value={profile.displayName} onChange={(e) => update('displayName', e.target.value)} maxLength={60} placeholder="How should we call you?" />
          <label className="field-label" htmlFor="role">Current role or focus</label>
          <input id="role" className="form-control" value={profile.role} onChange={(e) => update('role', e.target.value)} maxLength={80} placeholder="e.g. Frontend developer, student, career changer" />
          <label className="field-label" htmlFor="level">Experience level</label>
          <select id="level" className="form-control" value={profile.level} onChange={(e) => update('level', e.target.value)}><option>Exploring</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option><option>Experienced professional</option></select>
          <label className="field-label" htmlFor="interests">Technologies and interests</label>
          <input id="interests" className="form-control" value={profile.interests} onChange={(e) => update('interests', e.target.value)} maxLength={180} placeholder="e.g. TypeScript, Python, UX, cloud" />
          <label className="field-label" htmlFor="goal">A goal you are working towards</label>
          <input id="goal" className="form-control" value={profile.goal} onChange={(e) => update('goal', e.target.value)} maxLength={120} placeholder="e.g. Ship my first full-stack project" />
          <label className="field-label" htmlFor="bio">A little about you</label>
          <textarea id="bio" className="form-control form-textarea" value={profile.bio} onChange={(e) => update('bio', e.target.value)} maxLength={360} rows={4} placeholder="What motivates you to build and learn?" />
          <div className="form-actions"><button className="button button-primary" type="submit" disabled={!ready}>Save on this device</button><button className="button button-secondary" type="button" onClick={loadDemoProfile}>Load demo user</button><button className="button button-secondary" type="button" onClick={clearProfile}>Clear profile</button></div>
          <p className="form-feedback" id="profile-form-status" role="status" aria-live="polite" aria-atomic="true">{saveStatus === 'storage-unavailable' ? 'Browser storage is unavailable. Profile changes remain only while this page is open and will be lost when you leave or refresh.' : saveStatus === 'save-error' ? 'Could not save your profile in this browser. Check available storage and try again.' : saveStatus === 'clear-error' ? 'The form was cleared, but saved data could not be removed from this browser.' : saveStatus === 'cleared' ? 'Profile and avatar cleared from this browser.' : saveStatus === 'saved' ? 'Profile and avatar saved in this browser.' : 'Changes are not saved until you choose Save.'}</p>
        </form>

        <aside className="profile-preview" aria-label="Live profile preview">
          <p className="eyebrow">LIVE PREVIEW</p><div className="profile-avatar" aria-hidden="true">{profile.avatarDataUrl ? <img src={profile.avatarDataUrl} alt="" /> : profile.displayName.trim() ? profile.displayName.trim().slice(0, 2).toUpperCase() : 'OD'}</div>
          <h2>{profile.displayName.trim() || 'Your name here'}</h2><p className="profile-role">{profile.role || 'Your role or current focus'}</p>
          <span className="profile-level">{profile.level}</span>
          <div className="preview-divider" /><h3>Interested in</h3><p>{profile.interests || 'Your technologies and interests will appear here.'}</p>
          <h3>Next goal</h3><p>{profile.goal || 'Add a goal to give your learning direction.'}</p>
          {profile.bio && <><h3>About</h3><p>{profile.bio}</p></>}
          <span className="preview-footnote">Preview only · Not publicly visible</span>
        </aside>
      </div>
      <SiteFooter />
    </main>
    </>
  );
}
