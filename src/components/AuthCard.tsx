import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Moon, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/contexts/AuthContext";

interface AuthCardProps {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}

/** Shared centered layout for the sign-up and sign-in pages. */
const AuthCard = ({ title, description, children, footer }: AuthCardProps) => {
  const { configured } = useAuth();
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <Link to="/" className="flex items-center justify-center gap-2">
          <Moon className="h-7 w-7 text-primary" />
          <span className="font-bold font-serif tracking-tight text-foreground text-2xl">
            Sleep Social
          </span>
        </Link>
        <Card>
          <CardHeader>
            <CardTitle className="font-serif">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!configured && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Accounts aren't set up yet. Add your Firebase keys to a <code>.env</code> file
                  (see <code>.env.example</code>) and restart the site.
                </AlertDescription>
              </Alert>
            )}
            {children}
          </CardContent>
          <CardFooter className="justify-center text-sm text-muted-foreground">{footer}</CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default AuthCard;
