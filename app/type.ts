export type ProjectType = {
  id: number;
  documentId: string;
  title: string;
  description: string;
  image?: {
    url?: string;
    formats?: {
      large: { url: string };
      small: { url: string };
      medium: { url: string };
      thumbnail: { url: string };
    };
  };
  url: string;
  date: string;
  category: string;
  featured: boolean;
};

export type PostMeta = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  date: string;
  image: string;
};

export type StrapiResponse<T> = {
  data: T[];
};

export type StrapiResponseDataType = {
  id: number;
  documentId: string;
  title: string;
  description: string;
  image?: {
    url: string;
    formats: {
      large: { url: string };
      small: { url: string };
      medium: { url: string };
      thumbnail: { url: string };
    };
  };
  url: string;
  date: string;
  category: string;
  featured: boolean;
};

export type StrapiPostDataType = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  body: string;
  image?: {
    url?: string;
    formats?: {
      large: { url: string };
      small: { url: string };
      medium: { url: string };
      thumbnail: { url: string };
    };
  };
};
