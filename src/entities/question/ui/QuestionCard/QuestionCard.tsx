import { Skeleton } from '@mantine/core'
import { useState } from 'react'
import classNames from 'shared/library/ClassNames/classNames'
import s from './QuestionCard.module.scss'

interface QuestionCardProps {
	className?: string
	questionText: string
	price: number
	theme: string
	mediaType?: 'image' | 'video'
	mediaUrl?: string
}

export const QuestionCard = (props: QuestionCardProps) => {
	const { className, questionText, price, theme, mediaType, mediaUrl } = props
	const [imageLoaded, setImageLoaded] = useState(false)

	return (
		<div className={classNames(s.QuestionCard, {}, [className])}>
			<div className={s.header}>
				<span className={s.theme}>{theme}</span>
				<span className={s.price}>{price}</span>
			</div>

			<div className={s.contentWrapper}>
				<div className={classNames(s.questionText, { [s.withMedia]: !!mediaUrl }, [])}>
					{questionText}
				</div>

				{mediaUrl && (
					<div className={classNames(s.mediaContainer, { [s.loading]: mediaType === 'image' && !imageLoaded }, [])}>
						{mediaType === 'image' ? (
							<>
								{!imageLoaded && <Skeleton height={300} width="100%" animate={true} />}
								<img
									src={mediaUrl}
									alt="Изображение к вопросу"
									className={s.mediaImage}
									onLoad={() => setImageLoaded(true)}
									style={{ display: imageLoaded ? 'block' : 'none' }}
								/>
							</>
						) : (
							<video src={mediaUrl} autoPlay loop muted playsInline className={s.mediaVideo} />
						)}
					</div>
				)}
			</div>
		</div>
	)
}
