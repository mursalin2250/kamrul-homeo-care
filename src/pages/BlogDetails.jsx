import { Navigate, useParams } from 'react-router'
import articles from '../content/articles'
import articlesBn from '../content/articlesBn'
import content from '../content/site'
import { lang, t } from '../lib/lang'
import { asset } from '../data/assets'

export default function BlogDetails() {
  const { slug } = useParams()
  const post = content.posts.find((p) => p.slug === slug)
  const article = articles[slug] && { ...articles[slug], ...(lang === 'bn' && articlesBn[slug]) }
  if (!post || !article) return <Navigate to="/blogs" replace />

  const [first, second, last] = article.sections
  return (
    <div key={slug}>
      <section className="section paddingless">
        <div className="hero-blog-bg">
          <div className="w-layout-blockcontainer container-big w-container">
            <div className="blog-hero-top-wrap">
              <img src={asset('69b66901b97f1144b3a7cb62_Group_1171276412.svg')} alt="" className="hero-corner" />
              <img src={asset('69b66923b0d030eeb2c97677_Group_1171276411.svg')} alt="" className="hero-corner-bottom" />
              <div className="blog-hero-wrap">
                <h1 className="blog-hero-title">{post.title}</h1>
                <div className="date-holder">
                  <img src={asset('69af973491d4921190f6a5b9_Calendar.svg')} alt="" className="date-image" />
                  <div className="date-text white">{post.date}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section paddingless">
        <div className="w-layout-blockcontainer container-big w-container">
          <div className="thumbnail-big-wraper">
            <img src={asset(article.image)} alt="" className="thumbnail-big-image" />
            <article className="rich-text-wrap">
              <p>{article.intro}</p>
              <div className="rich-text-block--1 w-richtext">
                <h4>{first.title}</h4>
                <p>{first.text}</p>
              </div>
              <div className="rich-text-block---2 w-richtext">
                <h3>{second.title}</h3>
                <p>{second.text}</p>
                <blockquote>{article.quote}</blockquote>
                <h4>{last.title}</h4>
                <p>{last.text}</p>
              </div>
              <div className="rich-text-block---3 w-richtext">
                <h3>{t('Final Thoughts')}</h3>
                <p>{article.final}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  )
}
