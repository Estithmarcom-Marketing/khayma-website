import { AxiosInstance } from "axios";
import { TentDetailingFormData } from "../schemas/tent-detailing.schema";

export const requestTentDetailing = async (axiosInstance: AxiosInstance, data: TentDetailingFormData) => {
  const formData = new FormData();

  formData.append("user_name", data.user_name);
  formData.append("phone", data.phone);
  formData.append("description", data.description);
  formData.append("size", data.size);

  data.images.forEach((file: any, index: number) => {
    formData.append(`images[]`, file);
  });

  return axiosInstance.post("/tent", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
