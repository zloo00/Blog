'use client';

import Link from 'next/link';
import { getCopy } from '@/lib/i18n';
import { getAgeFromBirthDate, useLanguageStore, useProfileStore } from '@/lib/store';
import { formatDate } from '@/lib/date';

export default function ProfilePage() {
  const { language } = useLanguageStore();
  const { profile } = useProfileStore();
  const copy = getCopy(language);

  const age = getAgeFromBirthDate(profile.birthDate);

  return (
    <section className="page-grid">
      <div>
        <div className="pill">{copy.profileSubtitle}</div>
        <h1 className="heading">{copy.profileTitle}</h1>
        <p className="muted">{copy.profileSubtitle}</p>
      </div>

      <div className="profile-wrap">
        <div className="card profile-card">
          <img src={profile.avatar} alt={`${profile.firstName} avatar`} />
          <h3 style={{ marginTop: 12, fontSize: 22 }}>
            {profile.firstName} {profile.lastName}
          </h3>
          <p className="muted" style={{ textTransform: 'capitalize' }}>
            {profile.role}
          </p>
          <p className="muted">
            {copy.age}: {age ?? '--'}
          </p>
          <Link className="primary-btn" href="/profile/edit" style={{ marginTop: 14, display: 'inline-block' }}>
            {copy.editTitle}
          </Link>
        </div>

        <div className="card stack">
          <div className="field">
            <label>{copy.firstName}</label>
            <div>{profile.firstName}</div>
          </div>
          <div className="field">
            <label>{copy.lastName}</label>
            <div>{profile.lastName}</div>
          </div>
          <div className="field">
            <label>{copy.birthDate}</label>
            <div>{formatDate(profile.birthDate, language, 'long')}</div>
          </div>
          <div className="field">
            <label>{copy.role}</label>
            <div>{profile.role}</div>
          </div>
          <div className="field">
            <label>{copy.age}</label>
            <div>{age ?? '--'}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
