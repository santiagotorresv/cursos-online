import { Helmet } from "react-helmet-async";

interface Props {
    titulo: string;
    descripcion: string;
}

function SEO({ titulo, descripcion }: Props) {
    return (
        <Helmet>
            <title>{titulo} | EduOnline</title>

            <meta
                name="description"
                content={descripcion}
            />

            <meta
                property="og:title"
                content={`${titulo} | EduOnline`}
            />

            <meta
                property="og:description"
                content={descripcion}
            />

            <meta
                property="og:type"
                content="website"
            />

            <meta
                property="og:image"
                content={`${window.location.origin}/imagenes/react.png`}
            />
        </Helmet>
    );
}

export default SEO;