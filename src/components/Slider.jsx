import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * Rebuild of Webflow slider from data-attributes:
 * - animation: 'fade' | 'slide'
 * - duration: ms (default 500)
 * - easing: CSS easing
 * - infinite: boolean
 * - autoplay: boolean (data-autoplay)
 * - delay: ms between autoplay slides
 * - arrows + dots + swipe
 */
export default function Slider({
  children,
  animation = 'slide',
  duration = 500,
  easing = 'ease',
  infinite = true,
  autoplay = false,
  delay = 4000,
  className = '',
  maskClassName = '',
  slideClassName = '',
  overflow = 'hidden',
  gap = 0,
  leftIcon = <div className="icon w-icon-slider-left" />,
  rightIcon = <div className="icon-2 w-icon-slider-right" />,
  showArrows = true,
  showDots = true,
  leftArrowClass = 'left-arrow w-slider-arrow-left',
  rightArrowClass = 'right-arrow w-slider-arrow-right',
  navClass = 'slide-nav w-slider-nav w-slider-nav-invert w-round',
}) {
  const slides = Array.isArray(children) ? children : [children]
  const count = slides.length
  const [index, setIndex] = useState(0)
  const [animating, setAnimating] = useState(false)
  const touchStartX = useRef(0)
  const timer = useRef(null)
  const containerRef = useRef(null)

  const goTo = useCallback(
    (next) => {
      if (animating || count === 0) return
      let target = next
      if (infinite) {
        if (target < 0) target = count - 1
        if (target >= count) target = 0
      } else {
        target = Math.max(0, Math.min(count - 1, target))
      }
      if (target === index) return
      setAnimating(true)
      setIndex(target)
      setTimeout(() => setAnimating(false), duration)
    },
    [animating, count, duration, index, infinite]
  )

  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  // Autoplay
  useEffect(() => {
    if (!autoplay || count <= 1) return
    timer.current = setInterval(next, delay)
    return () => clearInterval(timer.current)
  }, [autoplay, delay, next, count])

  // Pause on hover
  const pause = () => clearInterval(timer.current)
  const resume = () => {
    if (autoplay && count > 1) {
      timer.current = setInterval(next, delay)
    }
  }

  // Touch / swipe
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 40) {
      if (dx < 0) next()
      else prev()
    }
  }

  return (
    <div
      className={`${className} w-slider`}
      ref={containerRef}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      style={{ position: 'relative' }}
    >
      <div className={`mask ${maskClassName} w-slider-mask`} style={{ overflow }}>
        {slides.map((slide, i) => {
          const isActive = i === index
          const style =
            animation === 'fade'
              ? {
                  opacity: isActive ? 1 : 0,
                  transition: `opacity ${duration}ms ${easing}`,
                  position: i === 0 ? 'relative' : 'absolute',
                  inset: i === 0 ? undefined : 0,
                  width: '100%',
                  pointerEvents: isActive ? 'auto' : 'none',
                }
              : {
                  transform: `translateX(calc(${(i - index) * 100}% + ${(i - index) * gap}px))`,
                  transition: `transform ${duration}ms ${easing}`,
                  position: i === 0 ? 'relative' : 'absolute',
                  inset: i === 0 ? undefined : 0,
                  width: '100%',
                }
          return (
            <div key={i} className={`slide w-slide ${slideClassName}`} style={style} aria-hidden={!isActive}>
              {slide}
            </div>
          )
        })}
      </div>

      {showArrows && count > 1 && (
        <>
          <div className={leftArrowClass} onClick={prev} role="button" aria-label="previous">
            {leftIcon}
          </div>
          <div className={rightArrowClass} onClick={next} role="button" aria-label="next">
            {rightIcon}
          </div>
        </>
      )}

      {showDots && count > 1 && (
        <div className={navClass}>
          {slides.map((_, i) => (
            <div
              key={i}
              className={`w-slider-dot ${i === index ? 'w-active' : ''}`}
              onClick={() => goTo(i)}
              role="button"
              aria-label={`Show slide ${i + 1} of ${count}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
