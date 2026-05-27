export interface SectionContent {
  [key: string]: string | string[] | SectionContent | SectionContent[];
}

export interface Section {
  id: string;
  type: string;
  order: number;
  content: SectionContent;
}

export interface PageDocument {
  pageId: string;
  title: string;
  slug: string;
  sections: Section[];
  updatedAt: Date;
}

export interface UploadResult {
  url: string;
  key: string;
}
