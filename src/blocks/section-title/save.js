import {useBlockProps, PlainText} from '@wordpress/block-editor';

export default function Save({attributes}) {
    const {
        title,
        subTitle,
        showSubtitle,
        titleTag,
        titleColor,
        subtitleColor,
        titleFontSize,
        barWidth,
        subTitleFontSize,
        barColor
    } = attributes;

    const titleStyle = {
        ...(titleColor && {'--listzen-sec-tit-color': titleColor}),
        ...(subtitleColor && {'--listzen-sec-subtit-color': subtitleColor}),
        ...(barColor && {'--listzen-tit-bar-color': barColor}),
        ...(titleFontSize && {'--listzen-tit-fsize': titleFontSize + 'px'}),
        ...(subTitleFontSize && {'--listzen-subtit-fsize': subTitleFontSize + 'px'}),
        ...(barWidth && {'--listzen-tit-bar-width': barWidth + 'px'}),
    }

    const TitleTag = titleTag || 'h3';

    return (
        <div {...useBlockProps.save({className: 'listzen-section-title widget-purpose'})}
             style={titleStyle}
        >
            <div className="main-title-wrap">
                <TitleTag className={'main-title'}>
                    {title}
                </TitleTag>
            </div>

            {showSubtitle && (
                <div className="sub-title-wrap">
                    <p className={'sub-title'}>{subTitle}</p>
                </div>
            )}
        </div>
    );
}