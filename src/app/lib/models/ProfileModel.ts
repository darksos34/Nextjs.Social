import type { IProfileData } from '@/app/types/Profile';

export class ProfileModel {
    uuid?: string | null;
    name: string;
    email: string;
    description?: string | undefined;
    published: boolean;

    constructor(data: Partial<IProfileData>) {
        this.uuid = data.uuid ?? null;
        this.name = data.name ?? '';
        this.email = data.email ?? '';
        this.description = data.description;
        this.published = Boolean(data.published);
    }

    static fromApi(data: any): ProfileModel {
        return new ProfileModel({
            uuid: data.uuid ?? data.id ?? null,
            name: data.name ?? '',
            email: data.email ?? '',
            description: data.description,
            published: data.published ?? false,
        });
    }

    toApi(): IProfileData {
        return {
            uuid: this.uuid,
            name: this.name,
            email: this.email,
            description: this.description,
            published: this.published,
        };
    }
}
