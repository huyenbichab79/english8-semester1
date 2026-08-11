{reviews.map((review) => (
  <ReviewCard
    key={review.id}
    item={review}
    progress={progressFor(review.id)}
    onOpen={() => {
      if (!review.locked) {
        onOpenPage(review.id);
      }
    }}
  />
))}