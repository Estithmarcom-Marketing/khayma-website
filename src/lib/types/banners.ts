export interface BannerImage {
  id: number;
  name: string;
  url: string;
}

export interface BannerType {
  id: number;
  title_ar: string;
  title_en: string;
  position:
    | "top-right"
    | "top_right"
    | "under_category"
    | "gif"
    | "middle_top"
    | "middle_right"
    | "middle_left"
    | "bottom";
  redirect_url: string;
  banners: BannerImage[];
}

export interface BannersType {
  top_right: BannerType[];
  top_left: BannerType[];
  under_category: BannerType[];
  gif: BannerType[];
  middle_top: BannerType[];
  middle_right: BannerType[];
  middle_left: BannerType[];
  bottom: BannerType[];
}
