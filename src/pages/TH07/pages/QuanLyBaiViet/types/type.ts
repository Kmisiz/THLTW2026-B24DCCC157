import { IPost } from '../../../types/type';

export interface IPostFormData extends Omit<IPost, 'id' | 'viewCount' | 'createdAt'> { }
