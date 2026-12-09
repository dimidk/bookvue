// v14 deploy with the option when there is no authentication.
import axios from 'axios';

const publicAxios = axios.create({ baseURL: 'https://localhost:8595' });

export default publicAxios;
