export default function Screen({ children, noPadding = false, className = '' }) {
  return (
    <div className={`app-shell pb-24 ${noPadding ? '' : 'px-4 pt-6'} ${className}`}>
      {children}
    </div>
  );
}
