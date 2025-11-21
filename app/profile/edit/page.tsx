'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCopy } from '@/lib/i18n';
import { Profile, defaultProfile, getAgeFromBirthDate, useLanguageStore, useProfileStore } from '@/lib/store';
import { formatDate } from '@/lib/date';

const roles: Profile['role'][] = ['writer', 'developer', 'designer', 'product'];

export default function EditProfilePage() {
  const { language } = useLanguageStore();
  const { profile, updateProfile, resetProfile } = useProfileStore();
  const copy = getCopy(language);
  const router = useRouter();

  const [form, setForm] = useState<Profile>(profile);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateProfile(form);
    router.push('/profile');
  };

  const handleReset = () => {
    resetProfile();
    setForm(defaultProfile);
  };

  const age = getAgeFromBirthDate(form.birthDate);

  return (
    <section className="page-grid">
      <div>
        <div className="pill">{copy.editTitle}</div>
        <h1 className="heading">{copy.editTitle}</h1>
        <p className="muted">{copy.profileSubtitle}</p>
      </div>

      <form className="card stack" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="avatar">{copy.avatar}</label>
          <input
            id="avatar"
            name="avatar"
            type="url"
            value={form.avatar}
            onChange={(e) => setForm({ ...form, avatar: e.target.value })}
            placeholder="https://"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="firstName">{copy.firstName}</label>
          <input
            id="firstName"
            name="firstName"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="lastName">{copy.lastName}</label>
          <input
            id="lastName"
            name="lastName"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="birthDate">{copy.birthDate}</label>
          <input
            id="birthDate"
            name="birthDate"
            type="date"
            value={form.birthDate}
            onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
          />
          <span className="muted">
            {copy.age}: {age ?? '--'} / {formatDate(form.birthDate, language, 'long')}
          </span>
        </div>

        <div className="field">
          <label htmlFor="role">{copy.role}</label>
          <select
            id="role"
            name="role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value as Profile['role'] })}
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 10 }}>
          <button className="primary-btn" type="submit">
            {copy.save}
          </button>
          <button className="control-btn" type="button" onClick={handleReset}>
            {copy.reset}
          </button>
        </div>
      </form>
    </section>
  );
}
