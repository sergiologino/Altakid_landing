import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Страница не найдена — AltaKid</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <div className="container mx-auto px-4 pt-40 pb-24 text-center max-w-lg">
        <h1 className="text-4xl font-heading font-bold mb-4">404</h1>
        <p className="text-muted-foreground mb-8">
          Такой страницы нет. Вернитесь на главную или в раздел возможностей.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild>
            <Link to="/">На главную</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/funkcii">Возможности</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
