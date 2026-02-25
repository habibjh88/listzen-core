import {registerBlockType} from '@wordpress/blocks';
import {__} from "@wordpress/i18n";
import Edit from './edit';
import Save from './save';

registerBlockType("listzen/section-title", {
    title: __("Listzen: Section Title", "listzen-core"),
    category: "widgets",
    apiVersion: 2,
    description: "Listzen block, Listzen: Section Title",
    icon: "heading",
    supports: {
        align: ['center', 'wide', 'full']
    },
    keywords: [
        __("section title"),
        __("Listzen"),
    ],
    "attributes": {
        "layout": {
            "type": "string",
            "default": "style1"
        },
        "titleTag": {
            "type": "string",
            "default": "h3"
        },
        "title": {
            "type": "string",
            "source": "html",
            "selector": "h3",
            "default": "ListZen Title"
        },
        "titleFontSize": {
            "type": 'number',
            "default": null
        },
        "subTitle": {
            "type": "string",
            "source": "html",
            "selector": "p",
            "default": "ListZen Sub Title"
        },
        "barWidth": {
            "type": 'number',
            "default": null
        },
        "showSubtitle": {
            "type": "boolean",
            "default": false
        },
        "titleColor": {
            "type": 'string',
            "default": ''
        },
        "subtitleColor": {
            "type": 'string',
            "default": ''
        },
        "barColor": {
            "type": 'string',
            "default": ''
        },
    },
    save: Save,
    edit: Edit
});