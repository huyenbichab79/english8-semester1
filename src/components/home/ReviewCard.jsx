import { Icon } from "./HomeIcons";
import { ReviewIllustration } from "./HomeIllustrations";

export default function ReviewCard({
  item,
  progress,
  onOpen
}) {

  return (
    <article className="review-card">

      <div className="review-card__image">
        <ReviewIllustration />
      </div>


      <div className="review-card__content">

        <div className="review-card__tag">
          {item.locked ? "🔒 Locked" : item.label}
        </div>


        <h3>
          {item.title}
        </h3>


        <p>
          {item.locked
            ? "This review will be available later."
            : `${progress.percent}% completed`
          }
        </p>



        <button
          type="button"
          className="review-card__button"
          onClick={onOpen}
          disabled={item.locked}
        >

          {item.locked
            ? "🔒 LOCKED"
            : progress.percent > 0
              ? "CONTINUE"
              : "START"
          }


          {!item.locked && (
            <Icon
              name="chevronRight"
              size={19}
            />
          )}

        </button>


      </div>

    </article>
  );
}