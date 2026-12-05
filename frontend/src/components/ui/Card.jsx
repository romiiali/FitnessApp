const paddings = { none: "", sm: "p-4", md: "p-6", lg: "p-6 lg:p-7" };

export default function Card({ as: Tag = "div", padding = "md", highlight = false, className = "", children, ...rest }) {
  return (
    <Tag
      className={`rounded-2xl bg-white/85 shadow-sm backdrop-blur-xl ${
        highlight ? "border-2 border-sky-400/60" : "border border-sky-200/70"
      } ${paddings[padding]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
