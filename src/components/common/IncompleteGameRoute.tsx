import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { isValidTheme } from "@/data/gameThemes";

export function IncompleteGameRoute() {
  const { theme } = useParams<{ theme: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    if (theme) {
      if (isValidTheme(theme)) {
        // Valid theme - redirect to mode selection
        navigate(`/mode/${theme}`, { replace: true });
      } else {
        // Invalid theme - redirect to home
        navigate("/", { replace: true });
      }
    } else {
      // No theme provided - redirect to home
      navigate("/", { replace: true });
    }
  }, [theme, navigate]);

  // Show loading state while redirecting
  return (
    <div className="min-h-screen flex items-center justify-center" style={{
      background: 'radial-gradient(ellipse at center, hsla(228, 25%, 14%, 1) 0%, hsla(228, 30%, 4%, 1) 100%)'
    }}>
      <div className="text-center">
        <div className="animate-pulse">
          <div className="w-16 h-16 rounded-full border-2 border-primary/30 border-t-primary/60 animate-spin mx-auto mb-4" />
        </div>
        <p className="font-display text-sm text-muted-foreground tracking-wider uppercase">
          Redirecting...
        </p>
      </div>
    </div>
  );
}
