import { Star, ThumbsUp, MessageSquare } from 'lucide-react'
import { Review } from '../../types'
import './ReviewSection.css'

interface ReviewSectionProps {
    reviews: Review[];
    averageRating: number;
    totalReviews: number;
}

const ReviewSection = ({ reviews, averageRating, totalReviews }: ReviewSectionProps) => {
    return (
        <div className="review-section">
            <div className="review-summary">
                <div className="rating-big">
                    <span className="rating-value">{averageRating.toFixed(1)}</span>
                    <div className="stars-row">
                        {[1, 2, 3, 4, 5].map(s => (
                            <Star
                                key={s}
                                size={18}
                                fill={s <= Math.round(averageRating) ? '#facc15' : 'transparent'}
                                color={s <= Math.round(averageRating) ? '#facc15' : '#d1d5db'}
                            />
                        ))}
                    </div>
                    <span className="total-label">{totalReviews} Ulasan</span>
                </div>

                <div className="rating-bars">
                    {[5, 4, 3, 2, 1].map(stars => (
                        <div key={stars} className="rating-bar-row">
                            <span className="star-label">{stars} <Star size={12} fill="#64748b" color="#64748b" /></span>
                            <div className="bar-bg">
                                <div className="bar-fill" style={{ width: stars === 5 ? '75%' : stars === 4 ? '15%' : '5%' }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="reviews-list">
                {reviews.map(review => (
                    <div key={review.id} className="review-item">
                        <div className="review-user">
                            <img src={review.userAvatar} alt={review.userName} className="user-avatar" />
                            <div className="user-info">
                                <span className="user-name">{review.userName}</span>
                                <div className="stars-mini">
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <Star
                                            key={s}
                                            size={12}
                                            fill={s <= review.rating ? '#facc15' : 'transparent'}
                                            color={s <= review.rating ? '#facc15' : '#d1d5db'}
                                        />
                                    ))}
                                    <span className="review-date">{review.date}</span>
                                </div>
                            </div>
                        </div>

                        <p className="review-comment">{review.comment}</p>

                        {review.images && review.images.length > 0 && (
                            <div className="review-images">
                                {review.images.map((img, idx) => (
                                    <img key={idx} src={img} alt="Review" className="review-img-thumb" />
                                ))}
                            </div>
                        )}

                        <div className="review-footer">
                            <button className="btn-action">
                                <ThumbsUp size={14} /> Membantu
                            </button>
                            <button className="btn-action">
                                <MessageSquare size={14} /> Balas
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <button className="btn btn-outline btn-block mt-6">Lihat Semua Ulasan</button>
        </div>
    )
}

export default ReviewSection
