import { Palette, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { COLOR_THEMES, useColorTheme, type ColorThemeName, type FontSize } from "@/lib/color-theme";
import { useLanguage } from "@/lib/i18n";

const FONT_SIZES: { value: FontSize; labelKey: "fontSmall" | "fontDefault" | "fontLarge" }[] = [
  { value: "small", labelKey: "fontSmall" },
  { value: "default", labelKey: "fontDefault" },
  { value: "large", labelKey: "fontLarge" },
];

export function ColorThemePicker() {
  const { theme, setTheme, fontSize, setFontSize } = useColorTheme();
  const { t } = useLanguage();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full hover-elevate" title={t.colorTheme}>
          <Palette className="h-5 w-5 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 p-4 rounded-2xl shadow-xl border-border/50">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 px-1">{t.colorTheme}</p>
        <div className="grid grid-cols-3 gap-2">
          {COLOR_THEMES.map(ct => (
            <button
              key={ct.name}
              onClick={() => setTheme(ct.name as ColorThemeName)}
              className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all duration-200 ${
                theme === ct.name
                  ? "bg-muted ring-2 ring-primary ring-offset-1"
                  : "hover:bg-muted/60"
              }`}
              title={ct.label}
            >
              <div
                className="w-6 h-6 rounded-full shadow-sm ring-1 ring-black/5"
                style={{ background: `linear-gradient(135deg, ${ct.swatch}, hsl(${ct.secondary}))` }}
              />
              <span className="text-[10px] font-semibold text-muted-foreground leading-none">{ct.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-border/40">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 px-1 flex items-center gap-1.5">
            <Type className="w-3.5 h-3.5" /> {t.fontSize}
          </p>
          <div className="flex gap-1.5">
            {FONT_SIZES.map(fs => (
              <button
                key={fs.value}
                onClick={() => setFontSize(fs.value)}
                className={`flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                  fontSize === fs.value
                    ? "bg-primary text-white shadow-md shadow-primary/25"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted"
                }`}
              >
                {t[fs.labelKey]}
              </button>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
