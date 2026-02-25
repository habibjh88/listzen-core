import { registerBlockType } from '@wordpress/blocks';
import {__} from "@wordpress/i18n";
import Edit from './edit';

registerBlockType("listzen/post-block", {
    title: __("Listzen: Blog Post", "listzen-core"),
    category: "widgets",
    apiVersion: 2,
    description: "Listzen block, Listzen: Blog Post",
    icon: "admin-post",
    supports: {
        align: ['center', 'wide', 'full']
    },
    keywords: [
        __("post grid"),
        __("Listzen"),
    ],
    save: () => null,
    edit: Edit
});