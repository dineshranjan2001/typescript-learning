import axios, { isAxiosError, type AxiosResponse } from "axios";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
}

interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}

interface Geo {
  lat: string;
  lng: string;
}

const fetchApi = async (): Promise<void> => {
  try {
    const response: AxiosResponse<User> = await axios.get(
      "https://jsonplaceholder.typicode.com/users",
    );
    console.log(response.data);
  } catch (error: unknown) {
    if (isAxiosError(error)) {
      console.log(error.message);
    }
  }
};

fetchApi()
