export interface Client {
  id: string;
  nom: string;
  prenom: string;
  adresse: string;
  npa: string;
  ville: string;
  pays: string;
}

export interface NotionClientProperties {
  'Contact name': {
    title: Array<{
      plain_text: string;
    }>;
  };
  Email?: {
    email: string | null;
  };
  'Phone Number'?: {
    phone_number: string | null;
  };
  Company?: {
    rich_text: Array<{
      plain_text: string;
    }>;
  };
  'Adresse (rue + numéro)'?: {
    rich_text: Array<{
      plain_text: string;
    }>;
  };
  'NPA (code postal)'?: {
    rich_text: Array<{
      plain_text: string;
    }>;
  };
  Ville?: {
    rich_text: Array<{
      plain_text: string;
    }>;
  };
  Pays?: {
    select: {
      name: string;
    } | null;
  };
}
