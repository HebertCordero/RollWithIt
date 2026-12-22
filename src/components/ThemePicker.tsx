import { themes, useTheme } from '../theme';

export default function ThemePicker() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-picker" role="group" aria-label="Color theme">
      <span className="theme-picker__label">Theme</span>
      {themes.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`theme-swatch theme-swatch--${t.id}`}
          aria-pressed={theme === t.id}
          aria-label={`${t.label} theme`}
          title={t.label}
          onClick={() => setTheme(t.id)}
        />
      ))}
    </div>
  );
}
