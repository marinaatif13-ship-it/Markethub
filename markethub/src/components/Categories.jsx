import CategoryCard from "./CategoryCard";

function Categories() {

    const categories = [

        {
            title: "BLEU DE CHANEL",
            image:
                "https://i.pinimg.com/736x/49/8f/2d/498f2d79d97e4067f1c49e8c303adb32.jpg"
        },

        {
            title: "VALENTINO VOCE VIVA",
            image:
                "https://i.pinimg.com/736x/9f/31/73/9f317341d86ca8dff66122cac664371a.jpg"
        },

        {
            title: "DIOR SAUVAGE",
            image:
                "https://i.pinimg.com/736x/16/32/ce/1632ce48900b37051783f73610045dd8.jpg"
        },

        {
            title: "DELINA EXCLUSIVE",
            image:
                "https://i.pinimg.com/1200x/bd/65/30/bd65304bbbc336aa699248a3cd688dee.jpg"
        }

    ];

    return (

        <section className="py-5">

            <div className="container">

                <h2 className="text-center fw-bold mb-5">

                    Explore Our Perfume Collections

                </h2>

                <div className="row">

                    {
                        categories.map((category, index) => (

                            <CategoryCard

                                key={index}

                                title={category.title}

                                image={category.image}

                            />

                        ))
                    }

                </div>

            </div>

        </section>

    );
}

export default Categories;