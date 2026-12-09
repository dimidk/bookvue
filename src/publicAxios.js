// v14 deploy with the option when there is no authentication.
import axios from 'axios';

const publicAxios = axios.create({ baseURL: 'https://bookinglabs.central.ntua.gr:9000' });


export default publicAxios;
