const modalConstants = ["pushModal", "removeModal"] as const;

export default Object.seal(modalConstants);
export type ModalConstant = keyof typeof modalConstants;
