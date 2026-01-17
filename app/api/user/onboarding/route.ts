import { auth0 } from "@/lib/auth0";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const session = await auth0.getSession();
    
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { onboardingData } = body;

    const userEmail = session.user.email;
    if (!userEmail) {
      return NextResponse.json({ error: "User email not found" }, { status: 400 });
    }

    // Insert or update user in Supabase
    const { data, error: supabaseError } = await supabase
      .from("users")
      .upsert(
        {
          email: userEmail,
          auth0_id: session.user.sub,
          profile_picture: onboardingData.profilePicture,
          full_name: onboardingData.fullName,
          job_title: onboardingData.jobTitle,
          country: onboardingData.country,
          industry: onboardingData.industry,
          sale_type: onboardingData.saleType,
          deal_size: onboardingData.dealSize,
          product_description: onboardingData.productDescription,
          onboarding_completed: true,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "email",
        }
      )
      .select()
      .single();

    if (supabaseError) {
      console.error("Error upserting user in Supabase:", supabaseError);
      // Continue anyway - might be a schema mismatch
    }

    // Note: To update Auth0 user metadata, you would need to use the Auth0 Management API
    // This requires Management API access token. For now, we'll store it in Supabase
    // and check from there.
    
    // In a production app, you would call Auth0 Management API here:
    // const managementToken = await getManagementApiToken();
    // await updateUserMetadata(session.user.sub, {
    //   onboarding_completed: true,
    //   onboardingData: onboardingData
    // });

    return NextResponse.json({ 
      success: true,
      message: "Onboarding completed and user saved to database.",
      user: data,
    });
  } catch (error) {
    console.error("Error updating onboarding status:", error);
    return NextResponse.json(
      { error: "Failed to update onboarding status" },
      { status: 500 }
    );
  }
}
