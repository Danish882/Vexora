export default function GlassCard({ as: Tag = "div", hover = false, className = "", children, ...rest }) {
  return (
    <Tag className={`glass rounded-[28px] ${hover ? "glass-hover" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
