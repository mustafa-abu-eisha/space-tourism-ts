export interface DestinationTypes {
  name: string;
  image: string;
  description: string;
  distance: string;
  travel: string;
}

export interface CrewTypes {
  name: string;
  image: string;
  role: string;
  bio: string;
}

export interface TechnologyTypes {
  name: string;
  images: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
  description: string;
}

export interface NavLinksTypes {
  isOpen?: boolean;
  handleCloseMenu?: () => void;
}

export interface NotFoundTypes {
  pageName: string;
}
