import content from '../../content/site'
import SectionHeading from '../shared/SectionHeading'
import Slider from '../Slider'
import { asset } from '../../data/assets'

export default function Testimonials({ items = content.testimonials }) {
  return (
    <section className="section overflow">
                <div className="w-layout-blockcontainer container-big w-container">
                    <SectionHeading {...content.headings.testimonials} variant="review" />
                </div>
                <div className="slider-inner">
                    <Slider
 className="testimonials-slider" maskClassName="testimonials-mask" slideClassName="testimonials-slide" overflow="visible"
 showDots={false} gap={24} leftArrowClass="slider-arrow left w-slider-arrow-left" rightArrowClass="slider-arrow right w-slider-arrow-right"
 leftIcon={<>
                            <img loading="lazy" src={asset('69dc7ea54e9497d73a3df151_Arrow_1.svg')} alt="" className="slider-icon _01" />
                            <img loading="lazy" src={asset('69b23a83a29b5220260633d6_Arrow_1_1_.svg')} alt="" className="slider-icon _02" />
                        </>}
 rightIcon={<>
                            <img loading="lazy" src={asset('69b23ab52f6cb49754da06cf_Arrow_1_2_.svg')} alt="" className="slider-icon _01" />
                            <img loading="lazy" src={asset('69b23ad869f1e2fd31cf6e4a_Arrow_1_3_.svg')} alt="" className="slider-icon _02" />
                        </>}
>
{items.map((item) => (
<div key={item.image}>
                                <div className="clinet-info-wrap">
                                    <div className="review-info-wrap">
                                        <div className="image-wraper">
                                            <img loading="lazy" src={asset(item.image)} alt="" className="client-image" />
                                        </div>
                                        <div className="review-wrap">
                                            <p className="review-text">{item.quote}</p>
                                            <div className="client-name-wrap">
                                                <div className="clint-heading">{item.name}</div>
                                                <div className="client-position">{item.role}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
))}
</Slider>
                </div>
            </section>
  )
}
