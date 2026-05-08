import { Layout } from "@/app/layouts/Layout";
import { ButtonFilled } from "@/components/buttons/ButtonFilled";
import { routes } from "@/constants/routes";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <Layout>
            <div className="flex flex-col items-center justify-center grow gap-4">
                <h1 className="text-6xl font-bold text-[var(--color-text-primary)]">
                    404
                </h1>
                <p className="text-lg text-[var(--color-text-secondary)]">
                    Lapa nav atrasta
                </p>
                <ButtonFilled onClick={() => navigate(routes.recipes.url)}>
                    Atpakaļ uz receptēm
                </ButtonFilled>
            </div>
        </Layout>
    );
};

export default NotFound;
