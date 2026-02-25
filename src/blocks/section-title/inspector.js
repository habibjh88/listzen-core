import {__} from '@wordpress/i18n';
import {
    InspectorControls,
    PanelColorSettings
} from '@wordpress/block-editor';
import {
    PanelBody,
    SelectControl,
    TextControl,
    ToggleControl,
    ColorPalette
} from '@wordpress/components';

export default function Inspector({attributes, setAttributes, setAttributesRender, allImgSizes}) {
    const {
        layout,
        title,
        titleFontSize,
        subTitleFontSize,
        barWidth,
        showSubtitle,
        titleTag,
        titleColor,
        subtitleColor,
        barColor
    } = attributes;


    return <InspectorControls>
        <PanelBody title={__('Section Title', 'listzen-core')}>

            <div className={`listzen-inspector-pannel`}>
                <SelectControl
                    label={__('Style', 'listzen-core')}
                    value={layout}
                    options={[
                        {label: 'Style-1', value: 'style1'},
                        {label: 'Style-2', value: 'style2'},
                    ]}
                    onChange={(val) => setAttributesRender({layout: val})}
                />

                <h4 className="pannel-section-title">{__("Title", "listzen-core")}</h4>


                <SelectControl
                    label={__('Title Tags', 'listzen-core')}
                    className="rttpg-control-field label-inline"
                    options={[
                        {label: __("H1", "listzen-core"), value: "h1"},
                        {label: __("H2", "listzen-core"), value: "h2"},
                        {label: __("H3", "listzen-core"), value: "h3"},
                        {label: __("H4", "listzen-core"), value: "h4"},
                        {label: __("H5", "listzen-core"), value: "h5"},
                        {label: __("H6", "listzen-core"), value: "h6"}
                    ]}
                    value={titleTag}
                    onChange={(titleTag) => setAttributes({titleTag})}
                    __nextHasNoMarginBottom
                    __next40pxDefaultSize
                />
                <TextControl
                    label={__('Title font size (px)', 'listzen-core')}
                    type="number"
                    value={titleFontSize ?? ''}
                    onChange={(val) => setAttributesRender({titleFontSize: parseInt(val) || ''})}
                />


                <div className="listzen-color-panel">
                    <PanelColorSettings
                        initialOpen={true}
                        colorSettings={[
                            {
                                value: titleColor,
                                onChange: (color) => setAttributes({titleColor: color}),
                                label: 'Title Color',
                            },
                        ]}
                    />
                </div>


                <h4 className="pannel-section-title">{__("Subtitle", "listzen-core")}</h4>
                <ToggleControl
                    label="Show Subtitle"
                    checked={showSubtitle}
                    onChange={(value) => setAttributes({showSubtitle: value})}
                />

                {showSubtitle && (
                    <>
                        <TextControl
                            label={__('subtitle font size (px)', 'listzen-core')}
                            type="number"
                            value={subTitleFontSize ?? ''}
                            onChange={(val) => setAttributesRender({subTitleFontSize: parseInt(val) || ''})}
                        />
                        <div className="listzen-color-panel">
                            <PanelColorSettings
                                initialOpen={true}
                                colorSettings={[
                                    {
                                        value: subtitleColor,
                                        onChange: (color) => setAttributes({subtitleColor: color}),
                                        label: 'Subtitle Color',
                                    },
                                ]}
                            />
                        </div>
                    </>
                )}

                {'style1' === layout && (
                    <>
                        <h4 className="pannel-section-title">{__("Bar", "listzen-core")}</h4>
                        <TextControl
                            label={__('Bar Width (px)', 'listzen-core')}
                            type="number"
                            value={barWidth ?? ''}
                            onChange={(val) => setAttributesRender({barWidth: parseInt(val) || ''})}
                        />

                        <div className="listzen-color-panel">
                            <PanelColorSettings
                                initialOpen={true}
                                colorSettings={[
                                    {
                                        value: barColor,
                                        onChange: (color) => setAttributes({barColor: color}),
                                        label: 'Bar Color',
                                    },
                                ]}
                            />
                        </div>

                    </>
                )}
            </div>

        </PanelBody>
    </InspectorControls>
}