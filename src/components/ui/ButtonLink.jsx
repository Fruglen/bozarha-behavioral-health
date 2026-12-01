import { Link } from 'react-router-dom';

export function ButtonLink({ to, variant = 'primary', children, ...props }) {
  return (
    <Link className={`button-link button-link--${variant}`} to={to} {...props}>
      {children}
    </Link>
  );
}
