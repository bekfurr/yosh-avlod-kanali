import type { ComponentType } from 'react';

export interface Video {
    id: string;
    title: string;
    thumbnailUrl: string;
    views: string;
    publishedAt: string;
}

export interface Program {
    id: number;
    title: string;
    description: string;
    download_url: string;
    version: string;
    created_at: string;
}

export interface ChannelStats {
    subscriberCount: string;
    viewCount: string;
    videoCount: string;
}

export interface OperatingSystem {
    id: string;
    name: string;
    description: string;
    downloadUrl: string;
    targetAudience: string;
    category: 'Cybersecurity' | 'Windows' | 'General';
    tags: string[];
    accentColor: string;
    logo: ComponentType;
    downloadSize: string;
    variants?: {
        language: string;
        architecture: string;
        downloadUrl: string;
        downloadSize?: string;
    }[];
    productKeys?: { edition: string; key: string }[];
}

export interface LocalAITool {
    id: string;
    title: string;
    description: Record<string, string>;
    url: string;
    tag: string;
    category: 'Engine' | 'GUI' | 'Hub' | 'Suite';
    accentColor: string;
}

export interface OfficeProduct {
    id: string;
    title: string;
    description: Record<string, string>;
    downloadUrl: string;
    version: string;
    size: string;
    accentColor: string;
}

