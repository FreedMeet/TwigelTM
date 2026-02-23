export declare const UserRole: {
    readonly admin: "admin";
    readonly editor: "editor";
    readonly viewer: "viewer";
};
export type UserRole = (typeof UserRole)[keyof typeof UserRole];
export declare const Status: {
    readonly not_started: "not_started";
    readonly in_progress: "in_progress";
    readonly done: "done";
    readonly cancelled: "cancelled";
    readonly on_hold: "on_hold";
};
export type Status = (typeof Status)[keyof typeof Status];
export declare const Priority: {
    readonly low: "low";
    readonly medium: "medium";
    readonly high: "high";
    readonly urgent: "urgent";
};
export type Priority = (typeof Priority)[keyof typeof Priority];
export declare const DocType: {
    readonly page: "page";
    readonly document: "document";
    readonly note: "note";
};
export type DocType = (typeof DocType)[keyof typeof DocType];
export declare const DocStatus: {
    readonly draft: "draft";
    readonly published: "published";
    readonly archived: "archived";
};
export type DocStatus = (typeof DocStatus)[keyof typeof DocStatus];
export declare const MeetingType: {
    readonly video: "video";
    readonly audio: "audio";
    readonly in_person: "in_person";
    readonly hybrid: "hybrid";
};
export type MeetingType = (typeof MeetingType)[keyof typeof MeetingType];
export declare const MeetingStatus: {
    readonly scheduled: "scheduled";
    readonly in_progress: "in_progress";
    readonly completed: "completed";
    readonly cancelled: "cancelled";
};
export type MeetingStatus = (typeof MeetingStatus)[keyof typeof MeetingStatus];
export declare const RecurringPattern: {
    readonly daily: "daily";
    readonly weekly: "weekly";
    readonly monthly: "monthly";
};
export type RecurringPattern = (typeof RecurringPattern)[keyof typeof RecurringPattern];
export declare const EntityType: {
    readonly project: "project";
    readonly task: "task";
    readonly doc: "doc";
    readonly meeting: "meeting";
};
export type EntityType = (typeof EntityType)[keyof typeof EntityType];
export declare const MembershipStatus: {
    readonly pending: "pending";
    readonly active: "active";
    readonly declined: "declined";
    readonly removed: "removed";
};
export type MembershipStatus = (typeof MembershipStatus)[keyof typeof MembershipStatus];
//# sourceMappingURL=enums.d.ts.map