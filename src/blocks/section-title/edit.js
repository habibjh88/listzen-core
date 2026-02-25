const {Spinner} = wp.components;
import {
    useBlockProps,
    PlainText
} from '@wordpress/block-editor';

import {useEffect, useState} from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';
import Inspector from "./inspector";


export default function Edit({attributes, setAttributes}) {
    const {
        layout,
        title,
        subTitle,
        showSubtitle,
        titleTag,
        titleColor,
        titleFontSize,
        barWidth,
        subTitleFontSize,
        subtitleColor,
        barColor
    } = attributes;

    const [isRender, setIsRender] = useState([]);

    const setAttributesRender = (value) => {
        setAttributes(value)
        setIsRender(!isRender);
    }


    const TagName = titleTag || 'h2';

    const titleStyle = {
        ...(titleColor && {'--listzen-sec-tit-color': titleColor}),
        ...(subtitleColor && {'--listzen-sec-subtit-color': subtitleColor}),
        ...(barColor && {'--listzen-tit-bar-color': barColor}),
        ...(titleFontSize && {'--listzen-tit-fsize': titleFontSize + 'px'}),
        ...(subTitleFontSize && {'--listzen-subtit-fsize': subTitleFontSize + 'px'}),
        ...(barWidth && {'--listzen-tit-bar-width': barWidth + 'px'}),
    }

    return (
        <>
            <Inspector
                attributes={attributes}
                setAttributes={setAttributes}
                setAttributesRender={setAttributesRender}
            />

            <div {...useBlockProps({className: 'listzen-section-title widget-purpose'})}
                 style={titleStyle}
            >
                <div className="main-title-wrap">
                    <PlainText
                        className={'main-title'}
                        tagName={TagName}
                        placeholder="Enter section title..."
                        value={title}
                        onChange={(value) => setAttributes({title: value})}
                    />
                </div>
                {showSubtitle && (
                    <div className="sub-title-wrap">
                        <PlainText
                            className={'sub-title'}
                            tagName="p"
                            placeholder="Enter sub title..."
                            value={subTitle}
                            onChange={(value) => setAttributes({subTitle: value})}
                        />
                    </div>
                )}
            </div>
        </>
    );
}