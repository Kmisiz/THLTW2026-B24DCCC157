import { request } from 'umi';

export const getProducts = async () => {
    return request('/api/products');
};
