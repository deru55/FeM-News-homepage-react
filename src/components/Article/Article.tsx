import "./article.css";

type ArticleProps = {
  variant?: "new";
  image?: string;
  url: string;
  title: string;
  content: string;
};

const Article = ({ variant, url, title, content, image }: ArticleProps) => {
  if (variant === "new") {
    return (
      <article className="new-article">
        <h3 className="new-article__title">
          <a href={url}>{title}</a>
        </h3>

        <p>{content}</p>
      </article>
    );
  }

  return (
    <article className="top-article">
      <img src={image} alt="" className="top-article__image" />

      <div className="top-article__content">
        <h2 className="top-article__title">
          <a href={url}>{title}</a>
        </h2>

        <p>{content}</p>
      </div>
    </article>
  );
};

export default Article;
