import { asset } from '../../data/assets'

export default function Blogs() {
  return (
    <section className="section">
                <div className="w-layout-blockcontainer container-big w-container">
                    <div className="heading-wraper">
                        <h3 className="heading-title center">Blogs &amp; Insights</h3>
                        <div className="subheading-wrap blog">
                            <p className="sub-text">Stay informed with in-depth articles, expert advice, and the latest updates in healthcare and wellness.</p>
                        </div>
                    </div>
                    <div className="blog-home-itam-container">
                        <div className="blog-list w-dyn-list">
                            <div role="list" className="blog-list-item w-dyn-items">
                                <div role="listitem" className="blog-cms-list w-dyn-item">
                                    <a href="/blogs/10-early-warning-signs-you-should-never-ignore" className="blog-link w-inline-block">
                                        <div className="blog-image-wrap">
                                            <img src={asset('69b28e43507dbedc3b3c3e50_Mask_group_2x.png')} loading="lazy" alt="" className="blog-image" />
                                        </div>
                                        <div className="blog-title-wrap">
                                            <div className="date-wraper">
                                                <img src={asset('69b2648ae06f80ce2d66f62e_Calendar.svg')} loading="lazy" alt="" className="date-image" />
                                                <p className="blog-date">December 6, 2025</p>
                                            </div>
                                            <div className="blog-heading">10 Early Warning Signs You Should Never Ignore</div>
                                        </div>
                                    </a>
                                </div>
                                <div role="listitem" className="blog-cms-list w-dyn-item">
                                    <a href="/blogs/critical-warning-signs-you-must-pay-attention-to" className="blog-link w-inline-block">
                                        <div className="blog-image-wrap">
                                            <img src={asset('69b28dcf4a4da70e096e2150_Mask_group.png')} loading="lazy" alt="" className="blog-image" />
                                        </div>
                                        <div className="blog-title-wrap">
                                            <div className="date-wraper">
                                                <img src={asset('69b2648ae06f80ce2d66f62e_Calendar.svg')} loading="lazy" alt="" className="date-image" />
                                                <p className="blog-date">December 6, 2025</p>
                                            </div>
                                            <div className="blog-heading">Critical Warning Signs You Must Pay Attention To</div>
                                        </div>
                                    </a>
                                </div>
                                <div role="listitem" className="blog-cms-list w-dyn-item">
                                    <a href="/blogs/key-warning-signs-you-should-always-notice" className="blog-link w-inline-block">
                                        <div className="blog-image-wrap">
                                            <img src={asset('69b28d954a525b065293e321_Mask_group_1_-p-500.png')} loading="lazy" alt="" className="blog-image" />
                                        </div>
                                        <div className="blog-title-wrap">
                                            <div className="date-wraper">
                                                <img src={asset('69b2648ae06f80ce2d66f62e_Calendar.svg')} loading="lazy" alt="" className="date-image" />
                                                <p className="blog-date">December 6, 2025</p>
                                            </div>
                                            <div className="blog-heading">Key Warning Signs You Should Always Notice</div>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  )
}
