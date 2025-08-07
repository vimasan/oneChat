import { IMAGE_DEFAULT, URL } from '../../config/config';
import './css/avatar.css';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
}

const imageAvatar = (src: string) => {
  if (src) {
    return `${URL}/${src}`;
  }
  return IMAGE_DEFAULT;
};

export const Avatar = ({ src, alt, size = 'medium' }: AvatarProps) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-10 h-10',
    large: 'w-12 h-12'
  };

  return (
    <img
      src={imageAvatar(src)}
      alt={alt}
      className={`rounded-full ${sizeClasses[size]}`}
    />
  );
};