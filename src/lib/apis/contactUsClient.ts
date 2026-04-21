import { AxiosInstance } from "axios";
import { ContactUsFormData } from "../schemas/contact-us.schema";

export const submitContactUs = async (
  axiosInstance: AxiosInstance,
  data: ContactUsFormData,
) => {
  return axiosInstance.post("/contact-us", data);
};
