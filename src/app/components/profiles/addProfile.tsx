'use client';
import React, { useState } from 'react';
import type { ChangeEvent, FocusEvent } from 'react';
import type { IProfileData } from '@/app/types/Profile';
import { DEFAULT_PROFILE } from '@/app/types/defaultProfile';
import profileService from '@/app/pages/services/profileService';

type LocalProfile = IProfileData & { id?: string | null; published?: boolean };

const isValidEmail = (value: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

export default function AddProfile(): React.ReactElement {
    const [profile, setProfile] = useState<LocalProfile>(() => DEFAULT_PROFILE as unknown as LocalProfile);
    const [submitted, setSubmitted] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [originalProfile, setOriginalProfile] = useState<LocalProfile | null>(null);
    const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

    const isNew = profile.id == null;

    function onChangeTitle(e: ChangeEvent<HTMLInputElement>) {
        const name = e.target.value;
        setProfile((prev: LocalProfile) => ({ ...prev, name }));

        const trimmed = name.trim();
        setErrors((prev) => {
            if (trimmed === '') {
                return { ...prev, name: 'Name cannot be empty' };
            }
            const { name: _removed, ...rest } = prev;
            return rest;
        });
    }

    function onBlurName(e: FocusEvent<HTMLInputElement>) {
        const name = (e.target as HTMLInputElement).value;
        const trimmed = name.trim();
        setErrors((prev) => {
            if (trimmed === '') {
                return { ...prev, name: 'Name cannot be empty' };
            }
            const { name: _removed, ...rest } = prev;
            return rest;
        });
    }

    function onChangeEmail(e: ChangeEvent<HTMLInputElement>) {
        const email = e.target.value;
        setProfile((prev: LocalProfile) => ({ ...prev, email }));
        const trimmed = email.trim();
        const emailError =
            trimmed === ''
                ? 'Email cannot be empty'
                : !isValidEmail(email)
                    ? 'Please enter a valid email address'
                    : undefined;

        setErrors((prev) => {
            if (emailError) {
                return { ...prev, email: emailError };
            }
            const { email: _removed, ...rest } = prev;
            return rest;
        });
    }

    function onBlurEmail(e: FocusEvent<HTMLInputElement>) {
        const email = (e.target as HTMLInputElement).value;
        const trimmed = email.trim();
        const emailError =
            trimmed === ''
                ? 'Email cannot be empty'
                : !isValidEmail(email)
                    ? 'Please enter a valid email address'
                    : undefined;

        setErrors((prev) => {
            if (emailError) {
                return { ...prev, email: emailError };
            }
            const { email: _removed, ...rest } = prev;
            return rest;
        });
    }

    function newProfile() {
        setProfile({ ...DEFAULT_PROFILE } as unknown as LocalProfile);
        setSubmitted(false);
        setOriginalProfile(null);
        setIsEditing(false);
        setErrors({});
    }

    function startEdit() {
        setOriginalProfile({ ...profile });
        setIsEditing(true);
    }

    function cancelEdit() {
        if (isNew) {
            newProfile();
        } else if (originalProfile) {
            setProfile(originalProfile);
            setOriginalProfile(null);
            setIsEditing(false);
            setErrors({});
        }
    }

    async function saveProfile() {
        const fieldErrors: { name?: string; email?: string } = {};
        if (!profile.name || !profile.name.toString().trim()) {
            fieldErrors.name = 'Name cannot be empty';
        }
        if (!profile.email || !profile.email.toString().trim()) {
            fieldErrors.email = 'Email cannot be empty';
        } else if (!isValidEmail(profile.email)) {
            fieldErrors.email = 'Please enter a valid email address';
        }
        if (Object.keys(fieldErrors).length) {
            setErrors(fieldErrors);
            return;
        }

        try {
            const payload = { name: profile.name, email: profile.email };
            const created = await profileService.createProfile(payload);
            setProfile({
                id: (created as any).uuid ?? (created as any).id ?? null,
                name: (created as any).name ?? '',
                email: (created as any).email ?? '',
                published: (created as any).published ?? false,
            });
            setSubmitted(true);
            setIsEditing(false);
            setOriginalProfile(null);
            setErrors({});
            console.log(created);
        } catch (e) {
            console.error('createProfile failed', e);
        }
    }

    const { name, email } = profile;
    const title = isNew ? 'Add Profile' : isEditing ? 'Edit Profile' : 'Profile';

    const hasErrors =
        Boolean(Object.keys(errors).length) ||
        !name?.toString().trim() ||
        !email?.toString().trim() ||
        (email && !isValidEmail(email));

    return (
        <div>
            <div>{title}</div>

            <div>
                {submitted ? (
                    <div>
                        <div>You submitted successfully!</div>
                        <div>
                            <button onClick={newProfile} type="button">
                                Return
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div>
                            <label htmlFor="name">Name</label>
                            <input
                                id="name"
                                value={name ?? ''}
                                onChange={onChangeTitle}
                                onBlur={onBlurName}
                                disabled={(!isEditing && !isNew)}
                                aria-invalid={Boolean(errors.name)}
                                aria-describedby={errors.name ? 'name-error' : undefined}
                            />
                            {errors.name && (
                                <div id="name-error" style={{ color: 'crimson', marginTop: 6, fontSize: 13 }}>
                                    {errors.name}
                                </div>
                            )}
                        </div>

                        <div>
                            <label htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                value={email ?? ''}
                                onChange={onChangeEmail}
                                onBlur={onBlurEmail}
                                disabled={(!isEditing && !isNew)}
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={errors.email ? 'email-error' : undefined}
                            />
                            {errors.email && (
                                <div id="email-error" style={{ color: 'crimson', marginTop: 6, fontSize: 13 }}>
                                    {errors.email}
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>

            <div>
                {!submitted && (isNew || isEditing) ? (
                    <>
                        <button onClick={saveProfile} type="button" disabled={!!hasErrors}>
                            Create
                        </button>
                        <button onClick={cancelEdit} type="button">
                            Cancel
                        </button>
                    </>
                ) : (
                    !submitted && (
                        <button onClick={startEdit} type="button">
                            Edit
                        </button>
                    )
                )}
            </div>
        </div>
    );
}
