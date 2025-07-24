import './avatar.css';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
}

export const Avatar = ({ src, alt, size = 'medium' }: AvatarProps) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-10 h-10',
    large: 'w-12 h-12'
  };

  return (
    <img
      src={src || 'http://localhost:3000/uploads/avatar-default.png'}
      alt={alt}
      className={`rounded-full ${sizeClasses[size]}`}
    />
  );
};