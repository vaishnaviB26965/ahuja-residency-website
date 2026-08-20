import englishMessages from "../../messages/en.json";
import japaneseMessages from "../../messages/ja.json";

export type NavigationMessageKey = keyof typeof englishMessages.navigation;

type KeyShape<Value> = Value extends string
  ? string
  : Value extends object
    ? { [Key in keyof Value]: KeyShape<Value[Key]> }
    : never;

type SameKeyShape<Left, Right> = KeyShape<Left> extends KeyShape<Right>
  ? KeyShape<Right> extends KeyShape<Left>
    ? true
    : false
  : false;

type MessagesByLocale = SameKeyShape<
  typeof englishMessages,
  typeof japaneseMessages
> extends true
  ? {
      en: typeof englishMessages;
      ja: typeof japaneseMessages;
    }
  : never;

export const messagesByLocale: MessagesByLocale = {
  en: englishMessages,
  ja: japaneseMessages,
};
