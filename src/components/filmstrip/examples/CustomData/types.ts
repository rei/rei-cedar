/**
 * One item in the consumer's own data model.
 *
 * The shape is deliberately app-specific: the adapter is the only place that
 * needs to know how to translate it into filmstrip frames.
 */
export interface CustomItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}

/** Source data the CustomData example hands to its adapter. */
export interface CustomModel {
  items: CustomItem[];
  framesVisible?: number;
}

/** Props received by `CustomFrame` for each rendered item. */
export interface CustomFrameProps {
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}
