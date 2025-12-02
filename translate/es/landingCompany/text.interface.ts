export interface TranslateLandingCompanyInterface {
    header: {
        button: string;
    },
    hero: {
        title: string;
        subtitle: string;
        button: string;
        button2: string;
        tagExpectation: string;
        tagLevel: string;
        cards: {
            name: string;
            title: string;
            experience: string;
            state: string;
            skills: string[];
            expectation: string;
            level: string;
        }[];
    },
    createJob: {
        title: string;
        subtitle: string;
        basicInfo: {
            title: string;
            subtitle: string;
            fields: {
                titleProfesion: {
                    label: string;
                    placeholder: string;
                };
                departments: {
                    label: string;
                    placeholder: string;
                };
                profile: {
                    label: string;
                    placeholder: string;
                };
                experience: {
                    label: string;
                    placeholder: string;
                };
                skills: {
                    label: string;
                    placeholder: string;
                };
                requirements: {
                    label: string;
                    placeholder: string;
                    messageError: string;
                };
                description: {
                    label: string;
                    placeholder: string;
                    messageError: string;
                };
                numberVacants: {
                    label: string;
                    placeholder: string;
                };
                education: {
                    label: string;
                    placeholder: string;
                };
            };
        };
        location: {
            title: string;
            description: string;
            fields: {
                country: {
                    label: string;
                    placeholder: string;
                };
                state: {
                    label: string;
                    placeholder: string;
                };
                city: {
                    label: string;
                    placeholder: string;
                };
                postalCode: {
                    label: string;
                    placeholder: string;
                };
                address: {
                    label: string;
                    placeholder: string;
                };
            };
        };
        modality: {
            fields: {
                label: string;
                options: {
                    onSite: string;
                    remote: string;
                    hybrid: string;
                };
            };
        };
        contract: {
            title: string;
            description: string;
            fields: {
                day: {
                    label: string;
                    placeholder: string;
                    options: {
                        fullTime: string;
                        partTime: string;
                        hourly: string;
                    };
                };
                type: {
                    label: string;
                    placeholder: string;
                    options: {
                        contract_for_training: string;
                        temporary_contract: string;
                        unlimited_contract: string;
                        fixed_discontinuous_contract: string;
                        practice_agreement: string;
                        freelance: string;
                    };
                };
                salaryCurrency: {
                    label: string;
                    placeholder: string;
                    options: {
                        MXN: string;
                        USD: string;
                        EUR: string;
                    };
                };
                periodicity: {
                    label: string;
                    placeholder: string;
                    options: {
                        hourly: string;
                        daily: string;
                        weekly: string;
                        monthly: string;
                        yearly: string;
                    };
                };
                salaryMin: {
                    label: string;
                    placeholder: string;
                };
                salaryMax: {
                    label: string;
                    placeholder: string;
                    messageError: string;
                };
            };
        };
        approvalProcess: {
            title: string;
            subtitle: string;
            description: string;
        };
        noVacantModal: {
            title: string;
            subtitle: string;
            description: string;
            textButton: string;
            button: string;
        };
        successModal: {
            title: string;
            subtitle: string;
            description: string;
            options: {
                option1: {
                    title: string;
                    description: string;
                };
                option2: {
                    title: string;
                    description: string;
                };
                option3: {
                    title: string;
                    description: string;
                };
            };
        };
        button: string;
    };
    vacants: {
        title: string;
        tabs: {
            active: string;
            review: string;
        };
        messageVoidReview: string;
        messageVoidActive: string;
        messageLoading: string;
        location: string;
        salary: string;
        status: string;
        expire: string;
        numCandidate: string;
        slots: string;
        buttonPipeline: string;
    };
    searchCandidate: {
        title: string;
        filter: {
            title: string;
            fields: {
                skills: {
                    title: string;
                    placeholder: string;
                    button: string;
                };
                experience: {
                    title: string;
                };
            };
            buttonClear: string;
            buttonSearch: string;
        };
        tip: {
            title: string;
            message: string;
        };
        messageVoid: string;
        messageLoading: string;
        buttonSee: string;
        buttonNext: string;
        buttonPrevious: string;
        foundCandidates: string;
    };
    searchIa: {
        title: string;
        tip: {
            title: string;
            message: string;
        };
        moreCandidates: {
            title: string;
            message: string;
        };
        buttonSee: string;
        buttonNext: string;
        buttonPrevious: string;
        voidCandidates: string;
        messageLoading: string;
    };
}