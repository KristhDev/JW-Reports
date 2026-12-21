import {
    AppMessages,
    AuthMessages,
    CoursesMessages,
    EmailMessages,
    ExpoMessages,
    LessonsMessages,
    NetworkMessages,
    PermissionsMessages,
    PreachingMessages,
    PionerMessages,
    ReturnVisitsMessages,
    SupabaseMessages
} from '@domain/types';

export abstract class MessagesServiceContract {
    public abstract get appMessages(): AppMessages;
    public abstract get authMessages(): AuthMessages;
    public abstract get coursesMessages(): CoursesMessages;
    public abstract get emailMessages(): EmailMessages;
    public abstract get expoMessages(): ExpoMessages;
    public abstract get lessonsMessages(): LessonsMessages;
    public abstract get networkMessages(): NetworkMessages;
    public abstract get permissionsMessages(): PermissionsMessages;
    public abstract get preachingMessages(): PreachingMessages;
    public abstract get pionerMessages(): PionerMessages;
    public abstract get returnVisitsMessages(): ReturnVisitsMessages;
    public abstract get supabaseMessages(): SupabaseMessages;
}