import { ScrollView, Text, View } from 'react-native';
import Header from '../components/header';
import IconNavigation from '../components/iconNavigation';
import JobCard from '../components/jobCard';
import LowBar from '../components/lowbar';
import { STYLES } from '../constants/uiDesign';

export default function MainScreen() {
  return (
    <View style={{ flex: 1 }}>
        <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        >
            <View style={STYLES.container}>
                <Header
                    searchPlaceholder="Search for jobs in Australia"
                    searchDestination="JobsFilter"
                />
                {/* Filter and Recommended */}
                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginVertical: 10,
                    }}
                    >
                    <Text style={STYLES.subtitle}>Recommended</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <Text style={STYLES.subtitle}>Filter</Text>

                        <IconNavigation
                        icon="options-outline"
                        destination="JobsFilter"
                        size={24}
                        />
                    </View>
                </View>

                {/* Job cards */}
                <JobCard
                id="ux-designer-junior"
                title="UX Designer Junior"
                company="Information & Technology Company"
                jobtype="Casual, on site"
                location="Perth, Western Australia"
                salary="$39 an hour"
                description={`We are looking for a Junior UX Designer who is passionate about understanding user needs, creating wireframes and prototypes, and improving digital experiences.

                What we offer:

                · Flexible working arrangements suitable for students.
                · Mentorship and opportunities to learn from experienced designers.
                · Hands-on experience with real-world projects.
                · A collaborative and supportive team environment.`}
                icon={require('../../assets/images/icon.png')}
                />

                <JobCard
                id="full-stack-developer1"
                title="Full-Stack Developer"
                company="Information & Technology Company"
                jobtype="Part time, remote"
                location="Osborne Park, Western Australia"
                salary="$41 an hour"
                description={`We are looking for a Junior Full Stack Developer to help build and maintain web applications. You will work with frontend and backend technologies, collaborate with the development team, and contribute to real-world projects. Basic knowledge of JavaScript, React, and databases is preferred.

                If this sounds like you, we encourage you to apply directly through the company email or website.`}
                icon={require('../../assets/images/favicon.png')}
                />
                
                <JobCard
                id="full-stack-developer2"
                title="Full-Stack Developer"
                company="Information & Technology Company"
                jobtype="Part time, remote"
                location="Osborne Park, Western Australia"
                salary="$41 an hour"
                description={`We are looking for a Junior Full Stack Developer to help build and maintain web applications. You will work with frontend and backend technologies, collaborate with the development team, and contribute to real-world projects. Basic knowledge of JavaScript, React, and databases is preferred.

                If this sounds like you, we encourage you to apply directly through the company email or website.`}
                icon={require('../../assets/images/favicon.png')}
                />

                <JobCard
                id="full-stack-developer3"
                title="Full-Stack Developer"
                company="Information & Technology Company"
                jobtype="Part time, remote"
                location="Osborne Park, Western Australia"
                salary="$41 an hour"
                description={`We are looking for a Junior Full Stack Developer to help build and maintain web applications. You will work with frontend and backend technologies, collaborate with the development team, and contribute to real-world projects. Basic knowledge of JavaScript, React, and databases is preferred.

                If this sounds like you, we encourage you to apply directly through the company email or website.`}
                icon={require('../../assets/images/favicon.png')}
                />

                <JobCard
                id="full-stack-developer4"
                title="Full-Stack Developer"
                company="Information & Technology Company"
                jobtype="Part time, remote"
                location="Osborne Park, Western Australia"
                salary="$41 an hour"
                description={`We are looking for a Junior Full Stack Developer to help build and maintain web applications. You will work with frontend and backend technologies, collaborate with the development team, and contribute to real-world projects. Basic knowledge of JavaScript, React, and databases is preferred.

                If this sounds like you, we encourage you to apply directly through the company email or website.`}
                icon={require('../../assets/images/favicon.png')}
                />

                <JobCard
                id="full-stack-developer5"
                title="Full-Stack Developer"
                company="Information & Technology Company"
                jobtype="Part time, remote"
                location="Osborne Park, Western Australia"
                salary="$41 an hour"
                description={`We are looking for a Junior Full Stack Developer to help build and maintain web applications. You will work with frontend and backend technologies, collaborate with the development team, and contribute to real-world projects. Basic knowledge of JavaScript, React, and databases is preferred.

                If this sounds like you, we encourage you to apply directly through the company email or website.`}
                icon={require('../../assets/images/favicon.png')}
                />

                <JobCard
                id="full-stack-developer6"
                title="Full-Stack Developer"
                company="Information & Technology Company"
                jobtype="Part time, remote"
                location="Osborne Park, Western Australia"
                salary="$41 an hour"
                description={`We are looking for a Junior Full Stack Developer to help build and maintain web applications. You will work with frontend and backend technologies, collaborate with the development team, and contribute to real-world projects. Basic knowledge of JavaScript, React, and databases is preferred.

                If this sounds like you, we encourage you to apply directly through the company email or website.`}
                icon={require('../../assets/images/favicon.png')}
                />

                <JobCard
                id="full-stack-developer7"
                title="Full-Stack Developer"
                company="Information & Technology Company"
                jobtype="Part time, remote"
                location="Osborne Park, Western Australia"
                salary="$41 an hour"
                description={`We are looking for a Junior Full Stack Developer to help build and maintain web applications. You will work with frontend and backend technologies, collaborate with the development team, and contribute to real-world projects. Basic knowledge of JavaScript, React, and databases is preferred.

                If this sounds like you, we encourage you to apply directly through the company email or website.`}
                icon={require('../../assets/images/favicon.png')}
                />
            </View>
        </ScrollView>

        <LowBar/>
        
    </View>
  );
}
